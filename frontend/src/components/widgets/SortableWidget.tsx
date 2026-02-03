'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Widget, isTextWidget, isCounterWidget } from '@/types';
import { TextWidgetComponent } from './TextWidget';
import { CounterWidgetComponent } from './CounterWidget';

interface SortableWidgetProps {
  widget: Widget;
}

export function SortableWidget({ widget }: SortableWidgetProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {isTextWidget(widget) && (
        <TextWidgetComponent widget={widget} isDragging={isDragging} />
      )}
      {isCounterWidget(widget) && (
        <CounterWidgetComponent widget={widget} isDragging={isDragging} />
      )}
    </div>
  );
}
