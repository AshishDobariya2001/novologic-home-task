import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsIn,
  IsObject,
  IsString,
  ValidateNested,
} from 'class-validator';
import type {
  TextWidgetSettings,
  CounterWidgetSettings,
  Widget,
  WidgetType,
} from '@/framework/interfaces';
import { Type } from 'class-transformer';

export class UpdateWidgetsDto {
  @ApiProperty({
    description: 'Array of widgets to update',
    type: 'array',
    example: [
      { id: 'widget-1', type: 'text', order: 1 },
      { id: 'widget-2', type: 'counter', order: 2 },
    ],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => Object)
  widgets: Widget[];
}

export class ReorderWidgetsDto {
  @ApiProperty({
    description: 'Widget IDs in desired order',
    example: ['widget-text-1', 'widget-counter-1'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  widgetIds: string[];
}

export class UpdateWidgetSettingsDto {
  @ApiPropertyOptional({
    description: 'Partial settings (text or counter)',
    example: { title: 'My Widget', content: 'Updated content' },
  })
  @IsObject()
  settings: Partial<TextWidgetSettings | CounterWidgetSettings>;
}

export class CounterActionDto {
  @ApiProperty({
    enum: ['increment', 'decrement'],
    description: 'Counter action',
  })
  @IsIn(['increment', 'decrement'])
  action: 'increment' | 'decrement';
}

export class AddWidgetDto {
  @ApiProperty({
    enum: ['text', 'counter'],
    description: 'Widget type to add',
  })
  @IsIn(['text', 'counter'])
  type: WidgetType;
}
