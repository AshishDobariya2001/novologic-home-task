import { ApiProperty } from '@nestjs/swagger';

class BaseResponse {}

export class SuccessResponse<T = any> extends BaseResponse {
  @ApiProperty()
  status: number;

  @ApiProperty()
  message: string;

  @ApiProperty()
  data: T;
}

export class ErrorResponse<T = any> extends BaseResponse {
  @ApiProperty()
  status: number;

  @ApiProperty()
  message: string;

  @ApiProperty()
  error: T;
}

export class ValidationErrorResponse {
  [field: string]: string[];
}
