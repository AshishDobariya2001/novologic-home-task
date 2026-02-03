import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Message } from '../constants/messages.constant';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err: any, user: any, info: Error | undefined): any {
    if (info) {
      if (info.name === 'TokenExpiredError') {
        throw new UnauthorizedException(Message.error.TOKEN_EXPIRED);
      }
      if (info.name === 'JsonWebTokenError') {
        throw new UnauthorizedException(Message.error.TOKEN_INVALID);
      }
    }

    if (err || !user) {
      throw err ? err : new UnauthorizedException(Message.error.TOKEN_MISSING);
    }

    return user;
  }
}
