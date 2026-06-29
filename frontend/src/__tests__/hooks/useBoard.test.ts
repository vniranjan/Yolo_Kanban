import { renderHook, act } from '@testing-library/react';
import { useBoard } from '@/hooks/useBoard';

describe('useBoard Hook', () => {
  it('should initialize with the initial board state', () => {
    const { result } = renderHook(() => useBoard());

    expect(result.current.board.columns).toHaveLength(5);
    expect(result.current.board.columns[0].title).toBe('To Do');
    expect(result.current.board.columns[1].title).toBe('In Progress');
    expect(result.current.board.columns[2].title).toBe('In Review');
    expect(result.current.board.columns[3].title).toBe('Testing');
    expect(result.current.board.columns[4].title).toBe('Done');
  });

  describe('addCard', () => {
    it('should add a card to a specific column', () => {
      const { result } = renderHook(() => useBoard());

      act(() => {
        result.current.addCard('col-todo', 'New Task', 'Task details');
      });

      const todoColumn = result.current.board.columns[0];
      expect(todoColumn.cards.length).toBeGreaterThan(3); // Initially has 3 cards

      const newCard = todoColumn.cards[todoColumn.cards.length - 1];
      expect(newCard.title).toBe('New Task');
      expect(newCard.details).toBe('Task details');
      expect(newCard.columnId).toBe('col-todo');
    });

    it('should generate unique IDs for new cards', () => {
      const { result } = renderHook(() => useBoard());

      let firstCardId: string;
      act(() => {
        const card1 = result.current.addCard('col-todo', 'Card 1');
        firstCardId = card1.id;
        result.current.addCard('col-todo', 'Card 2');
      });

      const todoColumn = result.current.board.columns[0];
      const cardIds = todoColumn.cards.map((c) => c.id);

      expect(new Set(cardIds).size).toBe(cardIds.length); // All IDs are unique
      expect(firstCardId).toBeTruthy();
    });

    it('should handle undefined details', () => {
      const { result } = renderHook(() => useBoard());

      act(() => {
        result.current.addCard('col-todo', 'Task without details');
      });

      const newCard = result.current.board.columns[0].cards.slice(-1)[0];
      expect(newCard.title).toBe('Task without details');
      expect(newCard.details).toBeUndefined();
    });
  });

  describe('deleteCard', () => {
    it('should delete a card by ID', () => {
      const { result } = renderHook(() => useBoard());

      const cardToDelete =result.current.board.columns[0].cards[0];
      const initialCount = result.current.board.columns[0].cards.length;

      act(() => {
        result.current.deleteCard(cardToDelete.id);
      });

      expect(result.current.board.columns[0].cards.length).toBe(initialCount - 1);
      expect(
        result.current.board.columns[0].cards.find((c) => c.id === cardToDelete.id)
      ).toBeUndefined();
    });

    it('should not affect other columns when deleting a card', () => {
      const { result } = renderHook(() => useBoard());

      const cardToDelete = result.current.board.columns[0].cards[0];
      const otherColumnInitialCount = result.current.board.columns[1].cards.length;

      act(() => {
        result.current.deleteCard(cardToDelete.id);
      });

      expect(result.current.board.columns[1].cards.length).toBe(otherColumnInitialCount);
    });
  });

  describe('moveCard', () => {
    it('should move a card to another column', () => {
      const { result } = renderHook(() => useBoard());

      const cardToMove = result.current.board.columns[0].cards[0];
      const fromColumnId = 'col-todo';
      const toColumnId = 'col-in-progress';
      const initialTargetCount = result.current.board.columns[1].cards.length;

      act(() => {
        result.current.moveCard(cardToMove.id, fromColumnId, toColumnId, 0);
      });

      // Card should be removed from source column
      expect(
        result.current.board.columns[0].cards.find((c) => c.id === cardToMove.id)
      ).toBeUndefined();

      // Card should be added to target column
      expect(
        result.current.board.columns[1].cards.find((c) => c.id === cardToMove.id)
      ).toBeTruthy();

      // Card's columnId should be updated
      const movedCard = result.current.board.columns[1].cards[0];
      expect(movedCard.columnId).toBe(toColumnId);
    });

    it('should insert card at correct index', () => {
      const { result } = renderHook(() => useBoard());

      const cardToMove = result.current.board.columns[0].cards[0];

      act(() => {
        result.current.moveCard(cardToMove.id, 'col-todo', 'col-in-progress', 1);
      });

      const targetCards = result.current.board.columns[1].cards;
      expect(targetCards[1].id).toBe(cardToMove.id);
    });
  });

  describe('renameColumn', () => {
    it('should rename a column', () => {
      const { result } = renderHook(() => useBoard());

      act(() => {
        result.current.renameColumn('col-todo', 'Backlog');
      });

      expect(result.current.board.columns[0].title).toBe('Backlog');
    });

    it('should not affect other columns', () => {
      const { result } = renderHook(() => useBoard());

      const originalName = result.current.board.columns[1].title;

      act(() => {
        result.current.renameColumn('col-todo', 'New Name');
      });

      expect(result.current.board.columns[1].title).toBe(originalName);
    });
  });

  describe('getColumn', () => {
    it('should return a column by ID', () => {
      const { result } = renderHook(() => useBoard());

      const column = result.current.getColumn('col-todo');

      expect(column).toBeTruthy();
      expect(column?.id).toBe('col-todo');
      expect(column?.title).toBe('To Do');
    });

    it('should return undefined for non-existent column', () => {
      const { result } = renderHook(() => useBoard());

      const column = result.current.getColumn('non-existent');

      expect(column).toBeUndefined();
    });
  });

  describe('getCard', () => {
    it('should return a card by ID', () => {
      const { result } = renderHook(() => useBoard());

      const firstCard = result.current.board.columns[0].cards[0];
      const card = result.current.getCard(firstCard.id);

      expect(card).toBeTruthy();
      expect(card?.id).toBe(firstCard.id);
    });

    it('should return undefined for non-existent card', () => {
      const { result } = renderHook(() => useBoard());

      const card = result.current.getCard('non-existent');

      expect(card).toBeUndefined();
    });
  });
});
