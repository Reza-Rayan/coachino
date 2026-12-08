import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CoachingService } from '../coaching/coaching.service';
import { GenerateAiProgramDto } from './dto/generate-ai-program.dto';
import { ProgramDay, ProgramType } from './entities/program.entity';
import { PROGRAM_MESSAGES } from '../common/messages/program.messages';

export interface AiGeneratedProgramDraft {
  clientId: string;
  title: string;
  type: ProgramType;
  description: string;
  days: ProgramDay[];
  usedAssessment: boolean;
}

@Injectable()
export class AiProgramService {
  private readonly logger = new Logger(AiProgramService.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly coachingService: CoachingService,
  ) {}

  async generateDraft(
    coachId: string,
    dto: GenerateAiProgramDto,
  ): Promise<AiGeneratedProgramDraft> {
    // 1. Verify active relationship & load client assessment data
    const relationship =
      await this.coachingService.verifyActiveCoachClientAccess(
        coachId,
        dto.clientId,
      );

    const apiKey = this.configService.get<string>('AI_API_KEY');
    const baseUrl =
      this.configService.get<string>('AI_BASE_URL') ||
      'https://api.openai.com/v1';
    const model = this.configService.get<string>('AI_MODEL') || 'gpt-4o-mini';

    if (!apiKey) {
      this.logger.error(
        'AI_API_KEY is not configured in environment variables',
      );
      throw new InternalServerErrorException(
        PROGRAM_MESSAGES.AI_SERVICE_UNAVAILABLE,
      );
    }

    const assessment = relationship.assessment;
    const daysCount =
      dto.daysCount ?? (dto.type === ProgramType.WORKOUT ? 4 : 7);

    const systemPrompt = this.buildSystemPrompt(dto.type);
    const userPrompt = this.buildUserPrompt(dto, daysCount, assessment);

    try {
      const response = await fetch(
        `${baseUrl.replace(/\/+$/, '')}/chat/completions`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            temperature: 0.4,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt },
            ],
            response_format: {
              type: 'json_schema',
              json_schema: {
                name: 'coachino_program_draft',
                strict: true,
                schema: this.getProgramJsonSchema(dto.type),
              },
            },
          }),
        },
      );

      if (!response.ok) {
        const errorText = await response.text();
        this.logger.error(`AI API error (${response.status}): ${errorText}`);
        throw new InternalServerErrorException(
          PROGRAM_MESSAGES.AI_SERVICE_UNAVAILABLE,
        );
      }

      const data = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const rawContent = data.choices?.[0]?.message?.content;

      if (!rawContent) {
        throw new InternalServerErrorException(
          PROGRAM_MESSAGES.AI_INVALID_RESPONSE,
        );
      }

      const parsed = JSON.parse(rawContent) as {
        title: string;
        description: string;
        days: ProgramDay[];
      };

      return {
        clientId: dto.clientId,
        title: parsed.title,
        type: dto.type,
        description: parsed.description,
        days: parsed.days,
        usedAssessment: Boolean(assessment),
      };
    } catch (error) {
      if (error instanceof InternalServerErrorException) {
        throw error;
      }
      this.logger.error('Failed to generate AI program draft', error);
      throw new InternalServerErrorException(
        PROGRAM_MESSAGES.AI_INVALID_RESPONSE,
      );
    }
  }

  private buildSystemPrompt(type: ProgramType): string {
    const domainRole =
      type === ProgramType.WORKOUT
        ? 'متخصص علم تمرین و طراحی برنامه‌های بدنسازی و آمادگی جسمانی'
        : 'متخصص تغذیه ورزشی و رژیم‌درمانی';

    return [
      `تو دستیار هوشمند یک مربی حرفه‌ای در پلتفرم کوچینو هستی و در نقش ${domainRole} عمل می‌کنی.`,
      'وظیفه تو تولید یک پیش‌نویس دقیق، علمی، ایمن و کاملاً به زبان فارسی روان برای بررسی و تایید نهایی مربی است.',
      'اگر شاگرد سابقه آسیب‌دیدگی یا محدودیت پزشکی دارد، حتماً حرکات یا مواد غذایی پرخطر را حذف و جایگزین ایمن پیشنهاد بده.',
      'خروجی باید دقیقاً مطابق با ساختار JSON تعریف‌شده باشد.',
    ].join(' ');
  }

  private buildUserPrompt(
    dto: GenerateAiProgramDto,
    daysCount: number,
    assessment?: {
      age?: number;
      gender?: 'MALE' | 'FEMALE';
      heightCm?: number;
      weightKg?: number;
      goal?: string;
      medicalNotes?: string;
    } | null,
  ): string {
    const assessmentLines = assessment
      ? [
          `سن: ${assessment.age ?? 'نامشخص'}`,
          `جنسیت: ${assessment.gender === 'MALE' ? 'مرد' : assessment.gender === 'FEMALE' ? 'زن' : 'نامشخص'}`,
          `قد: ${assessment.heightCm ? `${assessment.heightCm} سانتی‌متر` : 'نامشخص'}`,
          `وزن: ${assessment.weightKg ? `${assessment.weightKg} کیلوگرم` : 'نامشخص'}`,
          `هدف شاگرد: ${assessment.goal || 'نامشخص'}`,
          `ملاحظات پزشکی و آسیب‌دیدگی: ${assessment.medicalNotes || 'ندارد'}`,
        ].join('\n')
      : 'اطلاعات ارزیابی بدنی ثبت نشده است.';

    return [
      `نوع برنامه: ${dto.type === ProgramType.WORKOUT ? 'برنامه تمرینی (WORKOUT)' : 'برنامه تغذیه (DIET)'}`,
      `تعداد روزها: ${daysCount} روز`,
      '',
      '--- مشخصات و ارزیابی بدنی شاگرد ---',
      assessmentLines,
      '',
      '--- دستورالعمل مربی ---',
      dto.coachPrompt.trim(),
    ].join('\n');
  }

  private getProgramJsonSchema(type: ProgramType) {
    const isWorkout = type === ProgramType.WORKOUT;

    return {
      type: 'object',
      additionalProperties: false,
      required: ['title', 'description', 'days'],
      properties: {
        title: {
          type: 'string',
          description: 'عنوان حرفه‌ای و کوتاه برنامه به فارسی',
        },
        description: {
          type: 'string',
          description: 'توضیحات کلی، نکات گرم کردن یا اصول کلی برنامه به فارسی',
        },
        days: {
          type: 'array',
          items: {
            type: 'object',
            additionalProperties: false,
            required: ['dayNumber', 'title', 'items'],
            properties: {
              dayNumber: { type: 'integer' },
              title: {
                type: 'string',
                description: isWorkout
                  ? 'مثلاً: روز اول - سینه و جلو بازو'
                  : 'مثلاً: روز اول - رژیم ۱۸۰۰ کالری',
              },
              items: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: false,
                  required: isWorkout
                    ? ['name', 'sets', 'reps', 'restSeconds', 'notes']
                    : ['name', 'calories', 'macros', 'notes'],
                  properties: isWorkout
                    ? {
                        name: { type: 'string' },
                        sets: { type: 'string' },
                        reps: { type: 'string' },
                        restSeconds: { type: 'integer' },
                        notes: { type: 'string' },
                      }
                    : {
                        name: { type: 'string' },
                        calories: { type: 'integer' },
                        macros: { type: 'string' },
                        notes: { type: 'string' },
                      },
                },
              },
            },
          },
        },
      },
    };
  }
}
