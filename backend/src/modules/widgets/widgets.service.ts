import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { StorageService } from '@/framework/storage/storage.service';
import {
  Widget,
  TextWidget,
  CounterWidget,
  DEFAULT_TEXT_WIDGET,
  DEFAULT_COUNTER_WIDGET,
  WidgetType,
} from '@/framework/interfaces';
import { UserWidgetDataResponse } from './model';
import { Message } from '@/framework/constants/messages.constant';
import { randomUUID } from 'crypto';

@Injectable()
export class WidgetsService {
  constructor(private readonly storage: StorageService) {}

  getWidgets(userId: string): UserWidgetDataResponse {
    const widgets = this.storage.getUserWidgets(userId);
    return new UserWidgetDataResponse(widgets);
  }

  updateWidgets(userId: string, widgets: Widget[]): UserWidgetDataResponse {
    this.validateWidgets(widgets);
    const data = this.storage.updateUserWidgets(userId, widgets);
    return new UserWidgetDataResponse(data);
  }

  updateWidgetSettings(
    userId: string,
    widgetId: string,
    settings: Partial<TextWidget['settings'] | CounterWidget['settings']>,
  ): UserWidgetDataResponse {
    const userWidgets = this.storage.getUserWidgets(userId);
    const index = userWidgets.widgets.findIndex((w) => w.id === widgetId);
    if (index === -1) {
      throw new NotFoundException({
        message: Message.error.NOT_FOUND('Widget'),
      });
    }
    const widget = userWidgets.widgets[index];
    userWidgets.widgets[index] = {
      ...widget,
      settings: { ...widget.settings, ...settings },
    } as Widget;
    const data = this.storage.updateUserWidgets(userId, userWidgets.widgets);
    return new UserWidgetDataResponse(data);
  }

  reorderWidgets(userId: string, widgetIds: string[]): UserWidgetDataResponse {
    const userData = this.storage.getUserWidgets(userId);
    const map = new Map(userData.widgets.map((w) => [w.id, w]));
    const reordered = widgetIds.map((id, order) => {
      const widget = map.get(id);
      if (!widget) {
        throw new NotFoundException(`Widget with id ${id} not found`);
      }
      return { ...widget, order } as Widget;
    });
    return new UserWidgetDataResponse(
      this.storage.updateUserWidgets(userId, reordered),
    );
  }

  updateCounterValue(
    userId: string,
    widgetId: string,
    action: 'increment' | 'decrement',
  ): UserWidgetDataResponse {
    const userWidgets = this.storage.getUserWidgets(userId);
    const index = userWidgets.widgets.findIndex((w) => w.id === widgetId);
    if (index === -1) {
      throw new NotFoundException({
        message: Message.error.NOT_FOUND('Widget'),
      });
    }
    const widget = userWidgets.widgets[index];
    if (widget.type !== 'counter') {
      throw new BadRequestException({
        message: Message.error.INVALID_DATA('Widget'),
      });
    }
    const counter = widget;
    const { value, min, max, step } = counter.settings;
    const newValue =
      action === 'increment'
        ? Math.min(value + step, max)
        : Math.max(value - step, min);
    userWidgets.widgets[index] = {
      ...counter,
      settings: { ...counter.settings, value: newValue },
    };
    return new UserWidgetDataResponse(
      this.storage.updateUserWidgets(userId, userWidgets.widgets),
    );
  }

  addWidget(userId: string, type: WidgetType): UserWidgetDataResponse {
    const userWidgets = this.storage.getUserWidgets(userId);
    const newWidget: Widget =
      type === 'text'
        ? {
            id: randomUUID(),
            order: userWidgets.widgets.length,
            ...DEFAULT_TEXT_WIDGET,
          }
        : {
            id: randomUUID(),
            order: userWidgets.widgets.length,
            ...DEFAULT_COUNTER_WIDGET,
          };
    userWidgets.widgets.push(newWidget);
    return new UserWidgetDataResponse(
      this.storage.updateUserWidgets(userId, userWidgets.widgets),
    );
  }

  removeWidget(userId: string, widgetId: string): UserWidgetDataResponse {
    const userWidgets = this.storage.getUserWidgets(userId);
    const filtered = userWidgets.widgets.filter((w) => w.id !== widgetId);
    if (filtered.length === userWidgets.widgets.length) {
      throw new NotFoundException({
        message: Message.error.NOT_FOUND('Widget'),
      });
    }
    const reordered = filtered.map((w, i) => ({ ...w, order: i }));
    return new UserWidgetDataResponse(
      this.storage.updateUserWidgets(userId, reordered),
    );
  }

  private validateWidgets(widgets: Widget[]): void {
    for (const w of widgets) {
      if (!w?.id || !w?.type || typeof w.order !== 'number') {
        throw new BadRequestException('Invalid widget structure');
      }
      if (!['text', 'counter'].includes(w.type)) {
        throw new BadRequestException(`Invalid widget type: ${w.type}`);
      }
    }
  }
}
