import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from '../interfaces';

export const UserContext = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<{
      user?: User;
      headers: Record<string, string>;
    }>();

    return request.user as User;
  },
);
