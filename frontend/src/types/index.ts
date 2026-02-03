/**
 * Widget Dashboard - Frontend Types
 * 
 * These types mirror the backend interfaces for type safety
 */

// ==================== Widget Types ====================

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

// ==================== User Types ====================

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface UserWidgetData {
  userId: string;
  widgets: Widget[];
  updatedAt: string;
}

// ==================== Auth Types ====================

export interface LoginCredentials {
  email: string;
  pin: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// ==================== API Types ====================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

// ==================== UI Types ====================

export interface SettingsPanelState {
  isOpen: boolean;
  widgetId: string | null;
}

// Type guards
export function isTextWidget(widget: Widget): widget is TextWidget {
  return widget.type === 'text';
}

export function isCounterWidget(widget: Widget): widget is CounterWidget {
  return widget.type === 'counter';
}
