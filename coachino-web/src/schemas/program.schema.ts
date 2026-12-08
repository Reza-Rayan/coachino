import { z } from 'zod';

export const programItemSchema = z.object({
    name: z.string().trim().min(1, 'عنوان حرکت یا وعده الزامی است.'),
    sets: z.string().trim().optional().or(z.literal('')),
    reps: z.string().trim().optional().or(z.literal('')),
    restSeconds: z
        .number({ message: 'زمان استراحت باید عدد باشد.' })
        .min(0)
        .max(600)
        .optional(),
    calories: z
        .number({ message: 'کالری باید عدد باشد.' })
        .min(0)
        .max(5000)
        .optional(),
    macros: z.string().trim().optional().or(z.literal('')),
    notes: z.string().trim().optional().or(z.literal('')),
    videoUrl: z
        .string()
        .trim()
        .url('لینک ویدیو باید معتبر باشد.')
        .optional()
        .or(z.literal('')),
});

export const programDaySchema = z.object({
    dayNumber: z.number().min(1),
    title: z.string().trim().min(1, 'عنوان روز الزامی است.'),
    items: z
        .array(programItemSchema)
        .min(1, 'حداقل یک آیتم برای این روز ثبت کنید.'),
});

export const programFormSchema = z
    .object({
        title: z
            .string()
            .trim()
            .min(2, 'عنوان برنامه باید حداقل ۲ کاراکتر باشد.')
            .max(120, 'عنوان برنامه نمی‌تواند بیشتر از ۱۲۰ کاراکتر باشد.'),
        type: z.enum(['WORKOUT', 'DIET']),
        isTemplate: z.boolean(),
        clientId: z.string().optional().or(z.literal('')),
        description: z
            .string()
            .trim()
            .max(1000, 'توضیحات نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد.')
            .optional()
            .or(z.literal('')),
        days: z
            .array(programDaySchema)
            .min(1, 'برنامه باید حداقل شامل یک روز باشد.'),
    })
    .refine((data) => data.isTemplate || Boolean(data.clientId?.trim()), {
        message: 'انتخاب شاگرد برای برنامه‌های غیرقالبی الزامی است.',
        path: ['clientId'],
    });

export type ProgramFormValues = z.infer<typeof programFormSchema>;

export const aiDraftFormSchema = z.object({
    clientId: z.string().min(1, 'ابتدا شاگرد مورد نظر را انتخاب کنید.'),
    daysCount: z
        .number({ message: 'تعداد روز باید عدد باشد.' })
        .min(1, 'حداقل ۱ روز')
        .max(7, 'حداکثر ۷ روز'),
    coachPrompt: z
        .string()
        .trim()
        .min(5, 'توضیحات راهنما برای هوش مصنوعی باید حداقل ۵ کاراکتر باشد.')
        .max(600),
});

export type AiDraftFormValues = z.infer<typeof aiDraftFormSchema>;

export const assignTemplateSchema = z.object({
    clientId: z.string().min(1, 'انتخاب شاگرد الزامی است.'),
    customTitle: z
        .string()
        .trim()
        .max(120, 'عنوان نمی‌تواند بیشتر از ۱۲۰ کاراکتر باشد.')
        .optional()
        .or(z.literal('')),
});

export type AssignTemplateFormValues = z.infer<typeof assignTemplateSchema>;