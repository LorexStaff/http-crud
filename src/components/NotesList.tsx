import type { Note } from "../types";
import { NoteCard } from "./NoteCard";
import "./NotesList.css";

interface NotesListProps {
  notes: Note[];
  onDelete: (id: number) => Promise<void>;
  loading: boolean;
  error: string | null;
}

export const NotesList = ({
  notes,
  onDelete,
  loading,
  error,
}: NotesListProps) => {
  if (loading) {
    return <p className="notes-list__message">Загрузка заметок...</p>;
  }

  if (error) {
    return <p className="notes-list__error">Ошибка: {error}</p>;
  }

  if (notes.length === 0) {
    return <p className="notes-list__message">Нет заметок</p>;
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          id={note.id}
          content={note.content}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
