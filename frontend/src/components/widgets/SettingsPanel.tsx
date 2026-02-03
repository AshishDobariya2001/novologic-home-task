'use client';

import React, { useState, useEffect } from 'react';
import { useWidgets } from '@/contexts';
import { Widget, isTextWidget, isCounterWidget } from '@/types';
import { Input } from '@/components/ui';
import { X, Type, Hash } from 'lucide-react';

export function SettingsPanel() {
  const { widgets, settingsPanel, closeSettings, updateWidgetSettings } = useWidgets();
  const { isOpen, widgetId } = settingsPanel;

  const widget = widgets.find(w => w.id === widgetId);

  if (!isOpen || !widget) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 z-40 animate-fade-in"
        aria-hidden
        onClick={closeSettings}
      />
      <div className="fixed inset-y-0 right-0 w-80 max-w-[calc(100vw-2rem)] bg-white shadow-xl border-l border-gray-200 z-50 animate-slide-in-right flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            {isTextWidget(widget) ? <Type size={18} /> : <Hash size={18} />}
            <h2 className="font-semibold text-gray-900">Widget Settings</h2>
          </div>
          <button
            onClick={closeSettings}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {isTextWidget(widget) && <TextWidgetSettings widget={widget} />}
          {isCounterWidget(widget) && <CounterWidgetSettings widget={widget} />}
        </div>
      </div>
    </>
  );
}

function TextWidgetSettings({ widget }: { widget: Widget }) {
  const { updateWidgetSettings } = useWidgets();
  const settings = isTextWidget(widget) ? widget.settings : null;
  
  const [localSettings, setLocalSettings] = useState(settings);

  useEffect(() => {
    if (settings) setLocalSettings(settings);
  }, [settings]);

  if (!localSettings) return null;

  const handleChange = (key: string, value: string | number) => {
    const newSettings = { ...localSettings, [key]: value };
    setLocalSettings(newSettings);
    updateWidgetSettings(widget.id, { [key]: value });
  };

  return (
    <div className="space-y-4">
      <Input
        label="Title"
        value={localSettings.title}
        onChange={(e) => handleChange('title', e.target.value)}
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Content</label>
        <textarea
          value={localSettings.content}
          onChange={(e) => handleChange('content', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
          rows={4}
        />
      </div>
      <Input
        type="number"
        label="Font Size"
        value={localSettings.fontSize}
        onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 16)}
        min={8}
        max={72}
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Text Color</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={localSettings.textColor}
            onChange={(e) => handleChange('textColor', e.target.value)}
            className="w-10 h-10 rounded border border-gray-300 cursor-pointer"
          />
          <Input
            value={localSettings.textColor}
            onChange={(e) => handleChange('textColor', e.target.value)}
            className="flex-1"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Background</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={localSettings.backgroundColor}
            onChange={(e) => handleChange('backgroundColor', e.target.value)}
            className="w-10 h-10 rounded border border-gray-300 cursor-pointer"
          />
          <Input
            value={localSettings.backgroundColor}
            onChange={(e) => handleChange('backgroundColor', e.target.value)}
            className="flex-1"
          />
        </div>
      </div>
    </div>
  );
}

function CounterWidgetSettings({ widget }: { widget: Widget }) {
  const { updateWidgetSettings } = useWidgets();
  const settings = isCounterWidget(widget) ? widget.settings : null;
  
  const [localSettings, setLocalSettings] = useState(settings);

  useEffect(() => {
    if (settings) setLocalSettings(settings);
  }, [settings]);

  if (!localSettings) return null;

  const handleChange = (key: string, value: string | number) => {
    const newSettings = { ...localSettings, [key]: value };
    setLocalSettings(newSettings);
    updateWidgetSettings(widget.id, { [key]: value });
  };

  return (
    <div className="space-y-4">
      <Input
        label="Title"
        value={localSettings.title}
        onChange={(e) => handleChange('title', e.target.value)}
      />
      <Input
        type="number"
        label="Current Value"
        value={localSettings.value}
        onChange={(e) => handleChange('value', parseInt(e.target.value) || 0)}
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          type="number"
          label="Min"
          value={localSettings.min}
          onChange={(e) => handleChange('min', parseInt(e.target.value) || 0)}
        />
        <Input
          type="number"
          label="Max"
          value={localSettings.max}
          onChange={(e) => handleChange('max', parseInt(e.target.value) || 100)}
        />
      </div>
      <Input
        type="number"
        label="Step"
        value={localSettings.step}
        onChange={(e) => handleChange('step', parseInt(e.target.value) || 1)}
        min={1}
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Color</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={localSettings.color}
            onChange={(e) => handleChange('color', e.target.value)}
            className="w-10 h-10 rounded border border-gray-300 cursor-pointer"
          />
          <Input
            value={localSettings.color}
            onChange={(e) => handleChange('color', e.target.value)}
            className="flex-1"
          />
        </div>
      </div>
    </div>
  );
}
