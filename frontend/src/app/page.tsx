'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { Board } from '@/components/board/Board';
import { useBoard } from '@/hooks/useBoard';

export default function Home() {
  const { board, addCard, deleteCard, moveCard, renameColumn } = useBoard();

  return (
    <MainLayout>
      <Board
        columns={board.columns}
        onAddCard={addCard}
        onDeleteCard={deleteCard}
        onMoveCard={moveCard}
        onRenameColumn={renameColumn}
      />
    </MainLayout>
  );
}
