import { UserWidgetData, Widget } from '@/framework/interfaces';
import { ApiProperty } from '@nestjs/swagger';

export class UserWidgetDataResponse {
  @ApiProperty({
    type: 'array',
    items: { type: 'object' },
  })
  widgets: Widget[];

  @ApiProperty({
    type: 'string',
    description: 'Updated at',
  })
  updatedAt: string;

  constructor(data: UserWidgetData) {
    this.widgets = data.widgets;
    this.updatedAt = data.updatedAt;
  }
}
