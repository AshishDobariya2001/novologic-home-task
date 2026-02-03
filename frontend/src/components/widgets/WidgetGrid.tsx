'use client';

import React from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useWidgets } from '@/contexts';
import { SortableWidget } from './SortableWidget';
import { Loader2 } from 'lucide-react';

export function WidgetGrid() {
  const { widgets, isLoading, error, reorderWidgets } = useWidgets();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = widgets.findIndex(w => w.id === active.id);
      const newIndex = widgets.findIndex(w => w.id === over.id);

      const newOrder = [...widgets];
      const [removed] = newOrder.splice(oldIndex, 1);
      newOrder.splice(newIndex, 0, removed);

      const widgetIds = newOrder.map(w => w.id);
      reorderWidgets(widgetIds);
    }
  };

  if (isLoading && widgets.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[280px] rounded-2xl border border-dashed border-gray-200 bg-white/50">
        <Loader2 className="w-8 h-8 animate-spin text-primary-500" aria-hidden />
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="p-4 sm:p-5 bg-red-50 border border-red-200 rounded-xl text-red-800"
        role="alert"
      >
        <p className="text-sm font-medium">{error}</p>
      </div>
    );
  }

  if (widgets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[280px] rounded-2xl border border-dashed border-gray-200 bg-white/50 text-center px-6">
        <p className="text-gray-600 font-medium">No widgets yet</p>
        <p className="text-sm text-gray-500 mt-1">Use “Add Widget” in the header to add a Text or Counter widget.</p>
      </div>
    );
  }

  const sortedWidgets = [...widgets].sort((a, b) => a.order - b.order);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={sortedWidgets.map(w => w.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {sortedWidgets.map(widget => (
            <SortableWidget key={widget.id} widget={widget} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
