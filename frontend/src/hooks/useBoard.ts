'use client';

import { useState, useCallback } from 'react';
import { Board, Card, Column } from '@/types/board';
import { initialBoard } from '@/data/initialBoard';

/**
 * Hook for managing board state (columns and cards)
 */
export function useBoard() {
  const [board, setBoard] = useState<Board>(initialBoard);

  /**
   * Add a new card to a specific column
   */
  const addCard = useCallback(
    (columnId: string, title: string, details?: string) => {
      const newCard: Card = {
        id: `card-${Date.now()}`,
        title,
        details,
        columnId,
      };

      setBoard((prevBoard) => ({
        ...prevBoard,
        columns: prevBoard.columns.map((col) =>
          col.id === columnId ? { ...col, cards: [...col.cards, newCard] } : col
        ),
      }));

      return newCard;
    },
    []
  );

  /**
   * Delete a card by its ID
   */
  const deleteCard = useCallback((cardId: string) => {
    setBoard((prevBoard) => ({
      ...prevBoard,
      columns: prevBoard.columns.map((col) => ({
        ...col,
        cards: col.cards.filter((card) => card.id !== cardId),
      })),
    }));
  }, []);

  /**
   * Move a card to a different column
   */
  const moveCard = useCallback(
    (cardId: string, fromColumnId: string, toColumnId: string, newIndex: number) => {
      setBoard((prevBoard) => {
        // Find the card to move
        const cardToMove = prevBoard.columns
          .find((col) => col.id === fromColumnId)
          ?.cards.find((card) => card.id === cardId);

        if (!cardToMove) return prevBoard;

        // Remove card from source column
        const updatedColumns = prevBoard.columns.map((col) => {
          if (col.id === fromColumnId) {
            return {
              ...col,
              cards: col.cards.filter((card) => card.id !== cardId),
            };
          }
          return col;
        });

        // Add card to destination column
        return {
          ...prevBoard,
          columns: updatedColumns.map((col) => {
            if (col.id === toColumnId) {
              const updatedCards = [...col.cards];
              updatedCards.splice(newIndex, 0, {
                ...cardToMove,
                columnId: toColumnId,
              });
              return { ...col, cards: updatedCards };
            }
            return col;
          }),
        };
      });
    },
    []
  );

  /**
   * Rename a column
   */
  const renameColumn = useCallback((columnId: string, newTitle: string) => {
    setBoard((prevBoard) => ({
      ...prevBoard,
      columns: prevBoard.columns.map((col) =>
        col.id === columnId ? { ...col, title: newTitle } : col
      ),
    }));
  }, []);

  /**
   * Get a specific column by ID
   */
  const getColumn = useCallback(
    (columnId: string): Column | undefined => {
      return board.columns.find((col) => col.id === columnId);
    },
    [board.columns]
  );

  /**
   * Get a specific card by ID
   */
  const getCard = useCallback(
    (cardId: string): Card | undefined => {
      for (const column of board.columns) {
        const card = column.cards.find((c) => c.id === cardId);
        if (card) return card;
      }
      return undefined;
    },
    [board.columns]
  );

  return {
    board,
    addCard,
    deleteCard,
    moveCard,
    renameColumn,
    getColumn,
    getCard,
  };
}
