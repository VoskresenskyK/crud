import React, { useState } from 'react';

interface NotesFormProps {
  onAddNote: (content: string) => Promise<void>;
  isLoading: boolean;
}

export const NotesForm: React.FC<NotesFormProps> = ({ onAddNote, isLoading }) => {
  const [content, setContent] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    await onAddNote(content.trim());
    setContent('');
  };

  return (
    <section className="form-section">
      <h2>Новая заметка</h2>
      <form onSubmit={handleSubmit} id="note-form">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Введите текст заметки..."
          required
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="btn btn-submit" 
          disabled={isLoading || !content.trim()}
        >
          {isLoading ? 'Добавление...' : 'Добавить'}
        </button>
      </form>
    </section>
  );
};