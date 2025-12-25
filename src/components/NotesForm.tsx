import { useState } from "react";
import "./NotesForm.css";

interface NotesFormProps {
  onAdd: (content: string) => Promise<void>;
}

export const NotesForm = ({ onAdd }: NotesFormProps) => {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      setError("Заметка не может быть пустой");
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      await onAdd(content);
      setContent("");
    } catch {
      setError("Не удалось добавить заметку");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="notes-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Введите текст заметки..."
        disabled={isSubmitting}
        className="notes-form__input"
      />
      <button
        type="submit"
        disabled={isSubmitting || !content.trim()}
        className="notes-form__button"
      >
        {isSubmitting ? "Добавление..." : "Добавить"}
      </button>
      {error && <p className="notes-form__error">{error}</p>}
    </form>
  );
};
