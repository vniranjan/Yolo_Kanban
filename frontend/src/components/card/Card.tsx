'use client';

import React, { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Card as CardType } from '@/types/board';
import { Modal } from '@/components/ui';

interface CardProps {
  card: CardType;
  columnId: string;
  onDelete: (cardId: string) => void;
  onMoveCard: (cardId: string, fromColumnId: string, toColumnId: string, newIndex: number) => void;
}

/**
 * Card component - draggable task card
 */
export function Card({ card, columnId, onDelete, onMoveCard }: CardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Set up draggable for this card
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `card-${card.id}`,
    data: {
      columnId,
      cardId: card.id,
    },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className={`bg-white border-l-4 border-kanban-purple rounded-lg p-3 shadow-sm transition-all cursor-grab active:cursor-grabbing ${
          isDragging
            ? 'opacity-60 shadow-xl ring-2 ring-kanban-blue scale-105'
            : 'hover:shadow-lg hover:scale-102'
        }`}
        onClick={() => setShowDetails(true)}
        {...listeners}
        {...attributes}
        role="button"
        tabIndex={0}
        aria-label={`Card: ${card.title}`}
      >
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-kanban-navy text-sm truncate">
              {card.title}
            </h3>
            {card.details && (
              <p className="text-xs text-kanban-gray mt-1 line-clamp-2">
                {card.details}
              </p>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowDeleteConfirm(true);
            }}
            className="flex-shrink-0 text-kanban-gray hover:text-red-600 transition-colors"
            aria-label="Delete card"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Details Modal */}
      <Modal
        isOpen={showDetails}
        title={card.title}
        onClose={() => setShowDetails(false)}
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm text-kanban-gray">Title</p>
            <p className="font-semibold text-kanban-navy">{card.title}</p>
          </div>
          {card.details && (
            <div>
              <p className="text-sm text-kanban-gray">Details</p>
              <p className="text-kanban-navy">{card.details}</p>
            </div>
          )}
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm}
        title="Delete Card?"
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => onDelete(card.id)}
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous
      >
        <p className="text-kanban-gray">
          Are you sure you want to delete "{card.title}"? This action cannot be undone.
        </p>
      </Modal>
    </>
  );
}
