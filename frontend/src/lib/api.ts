import {
  ApiResponse,
  LoginCredentials,
  LoginResponse,
  UserWidgetData,
  Widget,
} from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

const STORAGE_KEYS = {
  TOKEN: 'widget_dashboard_token',
  USER: 'widget_dashboard_user',
} as const;

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(STORAGE_KEYS.TOKEN);
}

export function setStoredToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
}

export function clearStoredAuth(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
}

export function setStoredUser(user: object): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

export function getStoredUser(): object | null {
  if (typeof window === 'undefined') return null;
  const user = localStorage.getItem(STORAGE_KEYS.USER);
  return user ? JSON.parse(user) : null;
}

async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = getStoredToken();

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const body = await response.json();

    if (response.status === 401) {
      clearStoredAuth();
      throw new Error('Unauthorized');
    }

    if (!response.ok) {
      throw new Error(
        (body.error ?? body.message ?? body.statusCode) || 'Request failed'
      );
    }

    return {
      success: true,
      data: body.data as T,
      timestamp: body.timestamp ?? new Date().toISOString(),
    };
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error('An unexpected error occurred');
  }
}


export const authApi = {
  async login(credentials: LoginCredentials): Promise<ApiResponse<LoginResponse>> {
    const response = await apiFetch<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (response.success && response.data) {
      setStoredToken(response.data.accessToken);
      setStoredUser(response.data.user);
    }

    return response;
  },

  logout(): void {
    clearStoredAuth();
  },
};

export const widgetsApi = {
  async getWidgets(): Promise<ApiResponse<UserWidgetData>> {
    return apiFetch<UserWidgetData>('/widgets');
  },

  async updateWidgets(widgets: Widget[]): Promise<ApiResponse<UserWidgetData>> {
    return apiFetch<UserWidgetData>('/widgets', {
      method: 'PUT',
      body: JSON.stringify({ widgets }),
    });
  },

  async reorderWidgets(widgetIds: string[]): Promise<ApiResponse<UserWidgetData>> {
    return apiFetch<UserWidgetData>('/widgets/reorder', {
      method: 'PUT',
      body: JSON.stringify({ widgetIds }),
    });
  },

  async updateWidgetSettings(
    widgetId: string,
    settings: Partial<Widget['settings']>
  ): Promise<ApiResponse<UserWidgetData>> {
    return apiFetch<UserWidgetData>(`/widgets/${widgetId}/settings`, {
      method: 'PUT',
      body: JSON.stringify({ settings }),
    });
  },

  /**
     * Increment or decrement counter widget value
     */
    async updateCounter(
      widgetId: string,
      action: 'increment' | 'decrement'
    ): Promise<ApiResponse<UserWidgetData>> {
    return apiFetch<UserWidgetData>(`/widgets/${widgetId}/counter`, {
      method: 'POST',
      body: JSON.stringify({ action }),
    });
  },

  /**
   * Add a new widget
   */
  async addWidget(type: 'text' | 'counter'): Promise<ApiResponse<UserWidgetData>> {
    return apiFetch<UserWidgetData>('/widgets', {
      method: 'POST',
      body: JSON.stringify({ type }),
    });
  },

  /**
   * Remove a widget
   */
  async removeWidget(widgetId: string): Promise<ApiResponse<UserWidgetData>> {
    return apiFetch<UserWidgetData>(`/widgets/${widgetId}`, {
      method: 'DELETE',
    });
  },
};
