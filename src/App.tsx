import { useState, useEffect } from "react";
import "./App.css";
import { NotesForm } from "./components/NotesForm";
import { NotesList } from "./components/NotesList";
import type { Note } from "./types";
import { createNote, deleteNote, fetchNotes } from "./api";

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadNotes = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNotes();
      setNotes(data);
    } catch (err) {
      setError("Не удалось загрузить заметки");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleAddNote = async (content: string) => {
    await createNote(content);
    await loadNotes();
  };

  const handleDeleteNote = async (id: number) => {
    await deleteNote(id);
    await loadNotes();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Заметки</h1>
        <button
          className="app-refresh-btn"
          onClick={loadNotes}
          title="Обновить"
        >
          ↻
        </button>
      </header>

      <main className="app-main">
        <NotesForm onAdd={handleAddNote} />
        <NotesList
          notes={notes}
          onDelete={handleDeleteNote}
          loading={loading}
          error={error}
        />
      </main>
    </div>
  );
}

export default App;
