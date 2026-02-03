'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { widgetsApi } from '@/lib/api';
import { Widget, SettingsPanelState, isCounterWidget } from '@/types';
import { useAuth } from './AuthContext';

interface WidgetContextValue {
  widgets: Widget[];
  isLoading: boolean;
  error: string | null;
  settingsPanel: SettingsPanelState;
  
  // Widget operations
  fetchWidgets: () => Promise<void>;
  updateWidgets: (widgets: Widget[]) => Promise<void>;
  reorderWidgets: (widgetIds: string[]) => Promise<void>;
  updateWidgetSettings: (widgetId: string, settings: Partial<Widget['settings']>) => Promise<void>;
  incrementCounter: (widgetId: string) => Promise<void>;
  decrementCounter: (widgetId: string) => Promise<void>;
  addWidget: (type: 'text' | 'counter') => Promise<void>;
  removeWidget: (widgetId: string) => Promise<void>;
  
  // Settings panel
  openSettings: (widgetId: string) => void;
  closeSettings: () => void;
}

const WidgetContext = createContext<WidgetContextValue | null>(null);

interface WidgetProviderProps {
  children: ReactNode;
}

export function WidgetProvider({ children }: WidgetProviderProps) {
  const { isAuthenticated, logout } = useAuth();
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [settingsPanel, setSettingsPanel] = useState<SettingsPanelState>({
    isOpen: false,
    widgetId: null,
  });

  // Fetch widgets when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchWidgets();
    } else {
      setWidgets([]);
    }
  }, [isAuthenticated]);

  const fetchWidgets = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await widgetsApi.getWidgets();
      if (response.success && response.data) {
        setWidgets(response.data.widgets);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch widgets';
      if (msg === 'Unauthorized') {
        logout();
        setError(null);
        return;
      }
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [logout]);

  const updateWidgets = useCallback(async (newWidgets: Widget[]) => {
    // Optimistic update
    const previousWidgets = widgets;
    setWidgets(newWidgets);

    try {
      const response = await widgetsApi.updateWidgets(newWidgets);
      if (response.success && response.data) {
        setWidgets(response.data.widgets);
      }
    } catch (err) {
      // Rollback on error
      setWidgets(previousWidgets);
      setError(err instanceof Error ? err.message : 'Failed to update widgets');
    }
  }, [widgets]);

  const reorderWidgets = useCallback(async (widgetIds: string[]) => {
    // Optimistic update - reorder locally
    const previousWidgets = widgets;
    const reorderedWidgets = widgetIds.map((id, index) => {
      const widget = widgets.find(w => w.id === id);
      return widget ? { ...widget, order: index } : null;
    }).filter(Boolean) as Widget[];
    
    setWidgets(reorderedWidgets);

    try {
      const response = await widgetsApi.reorderWidgets(widgetIds);
      if (response.success && response.data) {
        setWidgets(response.data.widgets);
      }
    } catch (err) {
      setWidgets(previousWidgets);
      setError(err instanceof Error ? err.message : 'Failed to reorder widgets');
    }
  }, [widgets]);

  const updateWidgetSettings = useCallback(async (
    widgetId: string,
    settings: Partial<Widget['settings']>
  ) => {
    // Optimistic update
    const previousWidgets = widgets;
    setWidgets(widgets.map(w => 
      w.id === widgetId 
        ? { ...w, settings: { ...w.settings, ...settings } } as Widget
        : w
    ));

    try {
      const response = await widgetsApi.updateWidgetSettings(widgetId, settings);
      if (response.success && response.data) {
        setWidgets(response.data.widgets);
      }
    } catch (err) {
      setWidgets(previousWidgets);
      setError(err instanceof Error ? err.message : 'Failed to update widget');
    }
  }, [widgets]);

  const incrementCounter = useCallback(async (widgetId: string) => {
    const widget = widgets.find(w => w.id === widgetId);
    if (!widget || !isCounterWidget(widget)) return;

    // Optimistic update
    const previousWidgets = widgets;
    const { value, max, step } = widget.settings;
    const newValue = Math.min(value + step, max);
    
    setWidgets(widgets.map(w => 
      w.id === widgetId && isCounterWidget(w)
        ? { ...w, settings: { ...w.settings, value: newValue } }
        : w
    ));

    try {
      const response = await widgetsApi.updateCounter(widgetId, 'increment');
      if (response.success && response.data) {
        setWidgets(response.data.widgets);
      }
    } catch (err) {
      setWidgets(previousWidgets);
      setError(err instanceof Error ? err.message : 'Failed to increment counter');
    }
  }, [widgets]);

  const decrementCounter = useCallback(async (widgetId: string) => {
    const widget = widgets.find(w => w.id === widgetId);
    if (!widget || !isCounterWidget(widget)) return;

    // Optimistic update
    const previousWidgets = widgets;
    const { value, min, step } = widget.settings;
    const newValue = Math.max(value - step, min);
    
    setWidgets(widgets.map(w => 
      w.id === widgetId && isCounterWidget(w)
        ? { ...w, settings: { ...w.settings, value: newValue } }
        : w
    ));

    try {
      const response = await widgetsApi.updateCounter(widgetId, 'decrement');
      if (response.success && response.data) {
        setWidgets(response.data.widgets);
      }
    } catch (err) {
      setWidgets(previousWidgets);
      setError(err instanceof Error ? err.message : 'Failed to decrement counter');
    }
  }, [widgets]);

  const addWidget = useCallback(async (type: 'text' | 'counter') => {
    setIsLoading(true);
    try {
      const response = await widgetsApi.addWidget(type);
      if (response.success && response.data) {
        setWidgets(response.data.widgets);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add widget');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const removeWidget = useCallback(async (widgetId: string) => {
    // Optimistic update
    const previousWidgets = widgets;
    setWidgets(widgets.filter(w => w.id !== widgetId));
    
    // Close settings panel if removing the widget being edited
    if (settingsPanel.widgetId === widgetId) {
      setSettingsPanel({ isOpen: false, widgetId: null });
    }

    try {
      const response = await widgetsApi.removeWidget(widgetId);
      if (response.success && response.data) {
        setWidgets(response.data.widgets);
      }
    } catch (err) {
      setWidgets(previousWidgets);
      setError(err instanceof Error ? err.message : 'Failed to remove widget');
    }
  }, [widgets, settingsPanel.widgetId]);

  const openSettings = useCallback((widgetId: string) => {
    setSettingsPanel({ isOpen: true, widgetId });
  }, []);

  const closeSettings = useCallback(() => {
    setSettingsPanel({ isOpen: false, widgetId: null });
  }, []);

  return (
    <WidgetContext.Provider
      value={{
        widgets,
        isLoading,
        error,
        settingsPanel,
        fetchWidgets,
        updateWidgets,
        reorderWidgets,
        updateWidgetSettings,
        incrementCounter,
        decrementCounter,
        addWidget,
        removeWidget,
        openSettings,
        closeSettings,
      }}
    >
      {children}
    </WidgetContext.Provider>
  );
}

export function useWidgets(): WidgetContextValue {
  const context = useContext(WidgetContext);

  if (!context) {
    throw new Error('useWidgets must be used within a WidgetProvider');
  }

  return context;
}
