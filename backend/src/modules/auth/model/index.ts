import { User } from '@/framework/interfaces';
import { ApiProperty } from '@nestjs/swagger';

export class UserResponse {
  @ApiProperty({
    type: 'string',
    description: 'User ID',
  })
  id: string;

  @ApiProperty({
    type: 'string',
    description: 'User email',
  })
  email: string;

  @ApiProperty({
    type: 'string',
    description: 'User name',
  })
  name: string;

  constructor(user: User) {
    this.id = user.id;
    this.email = user.email;
    this.name = user.name;
  }
}

export class UserLoginResponse {
  @ApiProperty({
    type: UserResponse,
    description: 'User profile',
  })
  user: UserResponse;

  @ApiProperty({
    type: 'string',
    description: 'JWT token',
  })
  accessToken: string;

  constructor(user: User, token: string) {
    this.accessToken = token;
    this.user = new UserResponse(user);
  }
}
