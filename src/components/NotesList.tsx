import React from 'react';
import type { Note } from '../types';
import { NoteCard } from './NoteCard';

interface NotesListProps {
  notes: Note[];
  onDeleteNote: (id: number) => void;
}

export const NotesList: React.FC<NotesListProps> = ({ notes, onDeleteNote }) => {
  if (notes.length === 0) {
    return <div className="no-notes">Список заметок пуст</div>;
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteCard 
          key={note.id} 
          note={note} 
          onDelete={onDeleteNote} 
        />
      ))}
    </div>
  );
};