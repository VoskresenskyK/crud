import React, { useState, useEffect } from 'react';
import type { Note } from './types';
import { NotesList } from './components/NotesList';
import { NotesForm } from './components/NotesForm';

const API_URL = 'http://localhost:8080/notes';

export const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNotes = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }
      const data: Note[] = await response.json();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось загрузить заметки');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const initLoad = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);
        const data: Note[] = await response.json();
        
       
        if (isMounted) {
          setNotes(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Не удалось загрузить заметки');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    initLoad();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAddNote = async (content: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 0, content }),
      });

      if (!response.ok) {
        throw new Error('Не удалось добавить заметку');
      }

      await fetchNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при создании');
      setIsLoading(false);
    }
  };

  const handleDeleteNote = async (id: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Не удалось удалить заметку');
      }

      await fetchNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при удалении');
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Заметки</h1>
        <button 
          onClick={fetchNotes} 
          className="btn btn-refresh" 
          disabled={isLoading}
          title="Обновить список"
        >
          Обновить 🔁
        </button>
      </header>

      {error && <div className="error-banner">⚠️ Ошибка: {error}</div>}
      {isLoading && <div className="loading-indicator">Синхронизация данных...</div>}

      <NotesList notes={notes} onDeleteNote={handleDeleteNote} />
      <NotesForm onAddNote={handleAddNote} isLoading={isLoading} />
    </div>
  );
};

export default App;