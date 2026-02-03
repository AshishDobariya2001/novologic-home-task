import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable, map } from 'rxjs';
import { Response } from 'express';
import { DECORATORS } from '@nestjs/swagger/dist/constants';
import Stream from 'stream';

interface SwaggerHeader {
  description?: string;
  schema: {
    type: string;
    example: string;
  };
}

interface SwaggerResponseInfo {
  content?: Record<string, unknown>;
  headers?: Record<string, SwaggerHeader>;
  description?: string;
}

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const handler = context.getHandler();
    const apiResponses: Record<string, any> =
      this.reflector.getAllAndOverride(DECORATORS.API_RESPONSE, [handler]) ||
      [];
    const response = context.switchToHttp().getResponse<Response>();
    const info = apiResponses[response.statusCode] as SwaggerResponseInfo;

    if (info?.content && info?.headers) {
      response.setHeader('Content-Type', Object.keys(info.content)?.[0]);

      Object.entries(info.headers).forEach(([key, header]) => {
        response.setHeader(key, header?.schema?.example ?? '');
      });
    }

    return next.handle().pipe(
      map((data: unknown) => {
        const isBuffer = Buffer.isBuffer(data);
        const isStream = typeof (data as Stream)?.pipe === 'function';
        if (isBuffer || isStream) {
          return data;
        }
        return {
          status: response.statusCode,
          message: (info?.description as string) || 'Request successful',
          data: data,
          timestamp: new Date().toISOString(),
        };
      }),
    );
  }
}
