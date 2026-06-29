'use client';

import React, { useState } from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { Card as CardType, Column as ColumnType } from '@/types/board';
import { Card } from '@/components/card/Card';
import { AddCardModal } from '@/components/card/AddCardModal';
import { Button } from '@/components/ui';

interface ColumnProps {
  column: ColumnType;
  onAddCard: (columnId: string, title: string, details?: string) => void;
  onDeleteCard: (cardId: string) => void;
  onMoveCard: (cardId: string, fromColumnId: string, toColumnId: string, newIndex: number) => void;
  onRenameColumn: (columnId: string, newTitle: string) => void;
}

/**
 * Column component - displays cards in a droppable column
 */
export function Column({
  column,
  onAddCard,
  onDeleteCard,
  onMoveCard,
  onRenameColumn,
}: ColumnProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(column.title);
  const [showAddCardModal, setShowAddCardModal] = useState(false);

  // Set up drop zone for this column
  const { setNodeRef, isOver } = useDroppable({
    id: `column-${column.id}`,
    data: { columnId: column.id },
  });

  const handleSaveTitle = () => {
    if (editedTitle.trim()) {
      onRenameColumn(column.id, editedTitle.trim());
      setIsEditingTitle(false);
    }
  };

  const handleCancelTitle = () => {
    setEditedTitle(column.title);
    setIsEditingTitle(false);
  };

  const cardIds = column.cards.map((card) => `card-${card.id}`);

  return (
    <>
      <SortableContext items={cardIds} strategy={verticalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className={`bg-white rounded-lg shadow-md p-4 flex flex-col h-full transition-all ${
            isOver ? 'bg-blue-50 ring-2 ring-kanban-blue shadow-lg scale-102' : ''
          }`}
        >
          {/* Column Header */}
          <div
            className="mb-4 pb-3 border-b-2 border-slate-200"
            onDoubleClick={() => setIsEditingTitle(true)}
          >
            {isEditingTitle ? (
              <div className="flex gap-2">
                <input
                  autoFocus
                  type="text"
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  onBlur={handleSaveTitle}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveTitle();
                    if (e.key === 'Escape') handleCancelTitle();
                  }}
                  className="flex-1 px-2 py-1 border-2 border-kanban-blue rounded font-semibold"
                />
              </div>
            ) : (
              <h2 className="text-lg font-bold text-kanban-navy cursor-pointer hover:text-kanban-purple hover:scale-105 transition-all">
                {column.title}
              </h2>
            )}
            <p className="text-xs font-semibold text-slate-500 mt-2 uppercase tracking-wide">
              {column.cards.length} {column.cards.length === 1 ? 'Task' : 'Tasks'}
            </p>
          </div>

          {/* Cards List */}
          <div className="flex-1 space-y-3 overflow-y-auto mb-4 min-h-[200px] pr-1">
            {column.cards.length === 0 && (
              <div className="flex items-center justify-center h-full text-slate-300">
                <p className="text-sm font-medium">No tasks yet</p>
              </div>
            )}
            {column.cards.map((card) => (
              <Card
                key={card.id}
                card={card}
                columnId={column.id}
                onDelete={onDeleteCard}
                onMoveCard={onMoveCard}
              />
            ))}
          </div>

          {/* Add Card Button */}
          <Button
            variant="accent"
            size="sm"
            className="w-full font-semibold"
            onClick={() => setShowAddCardModal(true)}
          >
            + Add Card
          </Button>
        </div>
      </SortableContext>

      {/* Add Card Modal */}
      <AddCardModal
        isOpen={showAddCardModal}
        columnId={column.id}
        onClose={() => setShowAddCardModal(false)}
        onAddCard={onAddCard}
      />
    </>
  );
}
