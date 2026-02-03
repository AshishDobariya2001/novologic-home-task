import { HttpStatus, Type } from '@nestjs/common';

export const Message = {
  error: {
    INVALID_PROVIDER: 'Invalid login provider',
    INTERNAL_SERVER_ERROR: 'Oops! something went wrong',
    ACCOUNT_BLOCK_ERROR: 'Your account is blocked, Please contact admin.',
    INVALID_CREDENTIALS: 'The credentials entered are incorrect',
    TOKEN_INVALID: 'Token is invalid',
    TOKEN_MISSING: 'Token is missing',
    TOKEN_EXPIRED: 'Token is expired',
    INVALID_REQUEST: 'Invalid request',
    OTP_SENT: 'OTP sent successfully',
    OTP_VERIFIED: 'OTP verified successfully',
    OTP_EXPIRED: 'OTP expired',
    OTP_INVALID: 'OTP is invalid',
    USER_ALREADY_EXISTS: (field: string): string =>
      `User already exists with same the ${field}`,
    ALREADY_EXIST: (data: any) => `The ${data} already exist`,
    DOES_NOT_EXIST: (data: any) => `The ${data} doesn't exist`,
    INVALID_DATA: (data: any) => `${data} is invalid`,
    UNAUTHORIZED_ACCESS: 'Not authorized to perform this action',
    NOT_FOUND: (data: any) => `${data} not found`,
    NOT_ACTIVE: (data: any) => `${data} is not active`,
    VALIDATION_ERROR: `Validation error`,
    INVALID_TEMPLATE: (data: string) => `${data} import template is invalid`,
    REQUIRED: (data: any) => `${data} is required`,
    ALREADY_PUBLISHED: (data: any) => `The ${data} is already published`,
    ALREADY_USED: (data: any) => `The ${data} is already used`,
    PROGRAM_COMPLETED: 'The program completed',
    PROGRAM_DAY_COMPLETED: 'The program day completed',
  },
  response: {
    LOG: (data) => `You have ${data} successfully`,
    LIST_RES: (data: string): string => `${data} list`,
    GET_RES: (data: string): string => `${data} operation successful`,
    SAVED_RES: (data: string): string => `${data} operation successful`,
    DELETE_RES: (data: string): string => `${data} deleted successfully`,
    CREATE_RES: (data: string): string => `${data} created successfully`,
    COUNT_RES: (data: string): string => `${data} count`,
    UPDATE_RES: (data: string): string => `${data} updated successfully`,
    ADDED_RES: (data: string): string => `${data} added successfully`,
    IMPORT_RES: (data: string): string => `${data} imported successfully`,
    PASSWORD_RESET_RES: `Password reset successfully`,
    DOWNLOAD: (data: string) => `${data} export file generated successfully`,
    TOGGLE_RES: (data: string): string => `${data} status changed successfully`,
  },
  genOtpMessage: (otp: string): string => {
    return `Your OTP verification code is ${otp}`;
  },
};

export const errorInfos = {
  CREATED(message: string = 'Data', type: Type<unknown> = Object) {
    return {
      status: HttpStatus.CREATED,
      description: message,
      type,
    };
  },
  IMPORTED(message: string = 'Data', type: Type<unknown> = Object) {
    return {
      status: HttpStatus.CREATED,
      description: message,
      type,
    };
  },
  OK(
    message: string = 'OK',
    type: Type<unknown> = Object,
    { isArray }: { isArray: boolean } = { isArray: false },
  ) {
    return {
      status: HttpStatus.OK,
      description: message,
      type,
      isArray,
    };
  },
  BAD_REQUEST: {
    status: HttpStatus.BAD_REQUEST,
    description: Message.error.VALIDATION_ERROR,
  },
  UNAUTHORIZED: {
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized',
    type: Object,
  },
  INTERNAL_SERVER_ERROR: {
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Internal server error',
    type: Object,
  },
  NOT_FOUND_ERROR(message: string = 'Data') {
    return {
      status: HttpStatus.NOT_FOUND,
      description: Message.error.NOT_FOUND(message),
      type: Object,
    };
  },
  DOWNLOAD(data: string, contentType: string, fileName: string) {
    return {
      status: 200,
      description: Message.response.DOWNLOAD(data),
      contentType,
      fileName,
      schema: {
        type: 'string',
        format: 'binary',
      },
      headers: {
        'Content-Disposition': {
          schema: {
            type: 'string',
            example: `attachment; filename="${fileName}"`,
          },
        },
      },
    };
  },
};
