import { Controller, Get, Header } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiExcludeController } from '@nestjs/swagger';
import { SkipTransform } from './common/decorators/response.decorator';

@ApiExcludeController()
@SkipTransform()
@Controller()
export class AppController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  @Header('Content-Type', 'text/html')
  getRoot(): string {
    const apiPrefix = this.configService.get<string>('app.apiPrefix', 'api/v1');

    return `
      <!DOCTYPE html>
      <html lang="fa" dir="rtl">
        <head>
          <meta charset="UTF-8" />
          <title>Coachino API</title>
          <style>
            body { font-family: system-ui, sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #0f172a; color: #f8fafc; }
            .card { text-align: center; padding: 2.5rem; border-radius: 1rem; background: #1e293b; box-shadow: 0 10px 25px rgba(0,0,0,0.3); }
            a { display: inline-block; margin-top: 1.5rem; padding: 0.75rem 1.5rem; background: #10b981; color: #fff; text-decoration: none; border-radius: 0.5rem; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="card">
            <h1>Coachino Backend API</h1>
            <p>سرویس با موفقیت در حال اجرا است.</p>
            <a href="/${apiPrefix}/docs">مشاهده مستندات Swagger</a>
          </div>
        </body>
      </html>
    `;
  }
}
