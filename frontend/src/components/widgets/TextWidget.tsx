'use client';

import React from 'react';
import { TextWidget as TextWidgetType } from '@/types';
import { useWidgets } from '@/contexts';
import { Settings, GripVertical, Trash2 } from 'lucide-react';

interface TextWidgetProps {
  widget: TextWidgetType;
  isDragging?: boolean;
}

export function TextWidgetComponent({ widget, isDragging }: TextWidgetProps) {
  const { openSettings, removeWidget } = useWidgets();
  const { settings } = widget;

  return (
    <div
      className={`
        group relative rounded-xl border border-gray-200/90
        transition-all duration-200 overflow-hidden
        ${isDragging ? 'shadow-widget-drag scale-[1.02] opacity-90 ring-2 ring-primary-200' : 'shadow-widget hover:shadow-widget-hover'}
      `}
      style={{ backgroundColor: settings.backgroundColor }}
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
        <h3
          className="font-semibold mb-2"
          style={{ color: settings.textColor }}
        >
          {settings.title}
        </h3>
        <p
          className="leading-relaxed"
          style={{
            fontSize: `${settings.fontSize}px`,
            color: settings.textColor,
          }}
        >
          {settings.content}
        </p>
      </div>
    </div>
  );
}
