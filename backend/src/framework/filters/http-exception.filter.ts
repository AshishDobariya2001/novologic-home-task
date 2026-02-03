import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response: Response = ctx.getResponse();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    let data: any =
      exception instanceof HttpException
        ? exception.getResponse()
        : {
            message: 'Internal server error',
          };
    if (typeof data === 'string') {
      data = {
        message: data,
      };
    }
    response.status(status).json({
      ...data,
      status,
      stack:
        exception instanceof Error &&
        ['local', 'development'].includes(process.env.NODE_ENV!)
          ? exception.stack
          : undefined,
    });
  }
}
