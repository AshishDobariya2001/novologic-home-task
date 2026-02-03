'use client';

import React from 'react';
import { CounterWidget as CounterWidgetType } from '@/types';
import { useWidgets } from '@/contexts';
import { Settings, GripVertical, Trash2, Plus, Minus } from 'lucide-react';

interface CounterWidgetProps {
  widget: CounterWidgetType;
  isDragging?: boolean;
}

export function CounterWidgetComponent({ widget, isDragging }: CounterWidgetProps) {
  const { openSettings, removeWidget, incrementCounter, decrementCounter } = useWidgets();
  const { settings } = widget;
  const { value, min, max } = settings;

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div
      className={`
        group relative bg-white rounded-xl border border-gray-200/90
        transition-all duration-200 overflow-hidden
        ${isDragging ? 'shadow-widget-drag scale-[1.02] opacity-90 ring-2 ring-primary-200' : 'shadow-widget hover:shadow-widget-hover'}
      `}
    >
      <div className="absolute top-3 left-3 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md hover:bg-black/5" aria-label="Drag to reorder">
        <GripVertical size={18} />
      </div>

      <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => openSettings(widget.id)}
          className="p-2 rounded-lg hover:bg-black/5 text-gray-500 hover:text-gray-700 transition-colors"
          title="Settings"
          aria-label="Open settings"
        >
          <Settings size={16} />
        </button>
        <button
          type="button"
          onClick={() => removeWidget(widget.id)}
          className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors"
          title="Remove widget"
          aria-label="Remove widget"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="p-5 pt-10">
        <h3 className="font-semibold mb-4 text-gray-900">{settings.title}</h3>

        <div className="flex items-center justify-center gap-4 mb-4">
          <button
            type="button"
            onClick={() => decrementCounter(widget.id)}
            disabled={value <= min}
            className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            style={{ color: settings.color }}
            aria-label="Decrement"
          >
            <Minus size={20} />
          </button>

          <div
            className="text-4xl font-bold min-w-[100px] text-center tabular-nums"
            style={{ color: settings.color }}
          >
            {value}
          </div>

          <button
            type="button"
            onClick={() => incrementCounter(widget.id)}
            disabled={value >= max}
            className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            style={{ color: settings.color }}
            aria-label="Increment"
          >
            <Plus size={20} />
          </button>
        </div>

        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${percentage}%`,
              backgroundColor: settings.color,
            }}
          />
        </div>

        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>
    </div>
  );
}
