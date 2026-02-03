import { randomUUID } from "crypto";

export type WidgetType = 'text' | 'counter';

export interface TextWidgetSettings {
  title: string;
  content: string;
  fontSize: number;
  textColor: string;
  backgroundColor: string;
}

export interface CounterWidgetSettings {
  title: string;
  value: number;
  min: number;
  max: number;
  step: number;
  color: string;
}

export interface BaseWidget {
  id: string;
  type: WidgetType;
  order: number;
}

export interface TextWidget extends BaseWidget {
  type: 'text';
  settings: TextWidgetSettings;
}

export interface CounterWidget extends BaseWidget {
  type: 'counter';
  settings: CounterWidgetSettings;
}

export type Widget = TextWidget | CounterWidget;

// ==================== User Data ====================

export interface UserWidgetData {
  userId: string;
  widgets: Widget[];
  updatedAt: string;
}

// ==================== Auth Types ====================

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  name: string;
  iat?: number;
  exp?: number;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

// ==================== API Response Types ====================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

// ==================== Default Widget Configurations ====================

export const DEFAULT_TEXT_WIDGET: Omit<TextWidget, 'id' | 'order'> = {
  type: 'text',
  settings: {
    title: 'Welcome',
    content:
      'This is a customizable text widget. Edit the content in settings.',
    fontSize: 16,
    textColor: '#1f2937',
    backgroundColor: '#ffffff',
  },
};

export const DEFAULT_COUNTER_WIDGET: Omit<CounterWidget, 'id' | 'order'> = {
  type: 'counter',
  settings: {
    title: 'Counter',
    value: 0,
    min: 0,
    max: 100,
    step: 1,
    color: '#3b82f6',
  },
};

export function createDefaultWidgets(): Widget[] {
  return [
    {
      id: randomUUID(),
      order: 0,
      ...DEFAULT_TEXT_WIDGET,
    },
    {
      id: randomUUID(),
      order: 1,
      ...DEFAULT_COUNTER_WIDGET,
    },
  ];
}
