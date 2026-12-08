import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  RESPONSE_MESSAGE_KEY,
  SKIP_TRANSFORM_KEY,
} from '../decorators/response.decorator';

export interface ApiResponseFormat<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  meta?: Record<string, any>;
  timestamp: string;
}

@Injectable()
export class TransformResponseInterceptor<T> implements NestInterceptor<
  T,
  ApiResponseFormat<T> | T
> {
  constructor(private readonly reflector: Reflector) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponseFormat<T> | T> {
    // 1. Check if endpoint is marked with @SkipTransform()
    const skipTransform = this.reflector.getAllAndOverride<boolean>(
      SKIP_TRANSFORM_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (skipTransform) {
      return next.handle();
    }

    const ctx = context.switchToHttp();
    const response = ctx.getResponse();
    const statusCode = response.statusCode || 200;

    // 2. Get custom message from @ResponseMessage() decorator if provided
    const customDecoratorMessage = this.reflector.getAllAndOverride<string>(
      RESPONSE_MESSAGE_KEY,
      [context.getHandler(), context.getClass()],
    );

    return next.handle().pipe(
      map((payload: any) => {
        let message = customDecoratorMessage || 'عملیات با موفقیت انجام شد';
        let data = payload ?? null;
        let meta: Record<string, any> | undefined;

        // 3. Handle paginated responses shaped as { items, meta }
        if (
          payload &&
          typeof payload === 'object' &&
          'items' in payload &&
          'meta' in payload
        ) {
          data = payload.items;
          meta = payload.meta;
        }
        // 4. Extract message if service returned { message, ...rest }
        else if (
          payload &&
          typeof payload === 'object' &&
          typeof payload.message === 'string'
        ) {
          message = payload.message;
          const { message: _removed, ...rest } = payload;
          data = Object.keys(rest).length > 0 ? rest : null;
        }

        return {
          success: true,
          statusCode,
          message,
          data,
          ...(meta ? { meta } : {}),
          timestamp: new Date().toISOString(),
        };
      }),
    );
  }
}
