import React from 'react';
import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: number) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
  return (
    <div className="note-card">
      <p>{note.content}</p>
      <button 
        className="btn-delete" 
        onClick={() => onDelete(note.id)}
        title="Удалить заметку"
      >
        &times;
      </button>
    </div>
  );
};