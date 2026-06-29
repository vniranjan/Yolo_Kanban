'use client';

import React from 'react';
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { Column as ColumnType } from '@/types/board';
import { Column } from '@/components/column/Column';

interface BoardProps {
  columns: ColumnType[];
  onAddCard: (columnId: string, title: string, details?: string) => void;
  onDeleteCard: (cardId: string) => void;
  onMoveCard: (cardId: string, fromColumnId: string, toColumnId: string, newIndex: number) => void;
  onRenameColumn: (columnId: string, newTitle: string) => void;
}

/**
 * Board component - displays all columns with drag-and-drop support
 */
export function Board({
  columns,
  onAddCard,
  onDeleteCard,
  onMoveCard,
  onRenameColumn,
}: BoardProps) {
  // Configure drag sensors (pointer sensor for better mobile support)
  const sensors = useSensors(
    useSensor(PointerSensor, {
      distance: 8,
    } as any)
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    // Extract columnId and cardId from the IDs
    // Format: "column-{columnId}" for drop zones, "card-{cardId}" for cards
    const [activeType, activeId] = String(active.id).split('-');
    const [overType, overId] = String(over.id).split('-');

    // Only process card moves
    if (activeType !== 'card') return;

    const cardId = activeId;
    const fromColumnId = active.data.current?.columnId;
    const toColumnId = over.data.current?.columnId;

    if (!fromColumnId || !toColumnId) return;

    // Calculate the new index in the target column
    const targetColumn = columns.find((col) => col.id === toColumnId);
    if (!targetColumn) return;

    let newIndex = targetColumn.cards.length;

    // If dropping over another card, insert before it
    if (overType === 'card') {
      newIndex = targetColumn.cards.findIndex((card) => card.id === overId);
      if (newIndex === -1) newIndex = targetColumn.cards.length;
    }

    // Only call moveCard if something actually changed
    if (fromColumnId !== toColumnId || newIndex !== -1) {
      onMoveCard(cardId, fromColumnId, toColumnId, newIndex);
    }
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            onAddCard={onAddCard}
            onDeleteCard={onDeleteCard}
            onMoveCard={onMoveCard}
            onRenameColumn={onRenameColumn}
          />
        ))}
      </div>
    </DndContext>
  );
}
