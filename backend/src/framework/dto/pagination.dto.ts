import { IsOptional, IsInt, Min, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SortOrder } from '../constants/enum.constant';

export class PaginationDto {
  @ApiPropertyOptional({
    description: 'Page number (starts from 1)',
    example: 1,
    default: 1,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({
    description: 'Number of items per page',
    example: 10,
    default: 10,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number = 10;

  @ApiPropertyOptional({
    description: 'Sort order',
    example: SortOrder.ASC,
    default: SortOrder.DESC,
    enum: SortOrder,
  })
  @IsOptional()
  @IsString()
  sortOrder?: SortOrder;

  @ApiPropertyOptional({
    description: 'Column name to sort by',
    example: 'createdAt',
    default: 'createdAt',
  })
  @IsOptional()
  @IsString()
  sortBy?: string;
}

export class PaginatedModel {
  @ApiProperty({
    description: 'total items',
    example: 100,
  })
  @Type(() => Number)
  @IsInt()
  total: number;

  constructor(total: number) {
    this.total = total;
  }
}
