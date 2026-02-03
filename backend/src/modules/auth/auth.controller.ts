import { errorInfos, Message } from '@/framework/constants/messages.constant';
import { ApiResponseTypes } from '@/framework/decorators/api-response-type.decorator';
import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { LoginDto } from './dto';
import { UserLoginResponse } from './model';
import { AuthService } from './auth.service';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiResponseTypes([
    errorInfos.OK(Message.response.LOG('Login successful'), UserLoginResponse),
    errorInfos.BAD_REQUEST,
    errorInfos.UNAUTHORIZED,
    errorInfos.INTERNAL_SERVER_ERROR,
  ])
  login(@Body() dto: LoginDto): UserLoginResponse {
    return this.authService.login(dto);
  }
}
