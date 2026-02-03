import {
  IsEmail,
  IsString,
  IsNotEmpty,
  Matches,
  IsEnum,
  ValidateIf,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '@/framework/constants/app.constant';

export class LoginDto {
  @ApiProperty({
    example: 'admin@example.com',
  })
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email: string;

  @ApiProperty({
    example: '123456',
    description: '6-digit numeric PIN',
  })
  @IsString({ message: 'Pin must be a string' })
  @IsNotEmpty({ message: 'Pin is required' })
  pin: string;
}

export class SignUpUserDto {
  @ApiProperty({
    example: '+91',
    description: 'User country code',
  })
  @IsString({ message: 'Country code must be a string' })
  @IsNotEmpty({ message: 'Country code is required' })
  @Matches(/^\+\d{1,4}$/, {
    message: 'Country code must start with + followed by 1-4 digits',
  })
  countryCode: string;

  @ApiProperty({
    example: '9876543210',
    description: 'User mobile number',
  })
  @IsString({ message: 'Mobile number must be a string' })
  @IsNotEmpty({ message: 'Mobile number is required' })
  @Matches(/^\d{10}$/, {
    message: 'Mobile number must be exactly 10 digits',
  })
  mobileNumber: string;

  @ApiProperty({
    example: '123456',
    description: '6-digit numeric PIN',
  })
  @IsString({ message: 'PIN must be a string' })
  @IsNotEmpty({ message: 'PIN is required' })
  @Matches(/^\d{6}$/, {
    message: 'PIN must be exactly 6 digits',
  })
  pin: string;

  @ApiProperty({
    example: 'doctor',
    description: 'User role',
    enum: UserRole,
  })
  @IsEnum(UserRole, { message: 'Role must be a valid user role' })
  @IsNotEmpty({ message: 'Role is required' })
  role: UserRole;
}

export class VerifyOtpDto {
  @ApiProperty({
    example: 'email',
    enum: ['email', 'mobile'],
  })
  @IsEnum(['email', 'mobile'], {
    message: 'Type must be either email or mobile',
  })
  @IsNotEmpty({ message: 'Type is required' })
  type: 'email' | 'mobile';

  // ✅ Only required when type === 'email'
  @ApiProperty({
    example: 'doctor.medc@yopmail.com',
  })
  @ValidateIf((o: VerifyOtpDto) => o.type === 'email')
  @IsNotEmpty({ message: 'Email is required when type is email' })
  @IsEmail({}, { message: 'Please provide a valid email address' })
  email?: string;

  // ✅ Only required when type === 'mobile'
  @ApiProperty({
    example: '+91',
  })
  @ValidateIf((o: VerifyOtpDto) => o.type === 'mobile')
  @IsNotEmpty({ message: 'Country code is required when type is mobile' })
  @IsString({ message: 'Country code must be a string' })
  @Matches(/^\+\d{1,4}$/, {
    message: 'Country code must start with + followed by 1–4 digits',
  })
  countryCode?: string;

  // ✅ Only required when type === 'mobile'
  @ApiProperty({
    example: '9876543210',
  })
  @ValidateIf((o: VerifyOtpDto) => o.type === 'mobile')
  @IsNotEmpty({ message: 'Mobile number is required when type is mobile' })
  @IsString({ message: 'Mobile number must be a string' })
  @Matches(/^\d{10}$/, {
    message: 'Mobile number must be exactly 10 digits',
  })
  mobileNumber?: string;

  @ApiProperty({
    example: '123456',
  })
  @IsNotEmpty({ message: 'OTP is required' })
  @IsString({ message: 'OTP must be a string' })
  @Matches(/^\d{6}$/, {
    message: 'OTP must be exactly 6 digits',
  })
  otp: string;
}
