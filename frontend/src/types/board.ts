/**
 * Card type representing a single task card on the board
 */
export interface Card {
  id: string;
  title: string;
  details?: string;
  columnId: string;
}

/**
 * Column type representing a board column
 */
export interface Column {
  id: string;
  title: string;
  cards: Card[];
}

/**
 * Board type representing the entire Kanban board
 */
export interface Board {
  id: string;
  columns: Column[];
}
