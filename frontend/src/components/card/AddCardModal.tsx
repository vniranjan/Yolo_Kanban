'use client';

import React, { useState } from 'react';
import { Modal, Input, Textarea, Button } from '@/components/ui';

interface AddCardModalProps {
  isOpen: boolean;
  columnId: string;
  onClose: () => void;
  onAddCard: (columnId: string, title: string, details?: string) => void;
}

/**
 * Modal for adding a new card to a column
 */
export function AddCardModal({
  isOpen,
  columnId,
  onClose,
  onAddCard,
}: AddCardModalProps) {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<{ title?: string }>({});

  const handleSubmit = () => {
    // Validation
    if (!title.trim()) {
      setErrors({ title: 'Title is required' });
      return;
    }

    // Clear errors
    setErrors({});

    // Add card
    onAddCard(columnId, title.trim(), details.trim() || undefined);

    // Reset form
    setTitle('');
    setDetails('');
    onClose();
  };

  const handleClose = () => {
    setTitle('');
    setDetails('');
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      title="Add New Card"
      onClose={handleClose}
      onConfirm={handleSubmit}
      confirmText="Add Card"
      cancelText="Cancel"
    >
      <div className="space-y-4">
        <Input
          label="Title"
          placeholder="Enter card title..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors({});
          }}
          error={errors.title}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && title.trim()) {
              handleSubmit();
            }
          }}
          autoFocus
        />
        <Textarea
          label="Details (optional)"
          placeholder="Enter card details..."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          rows={4}
        />
      </div>
    </Modal>
  );
}
