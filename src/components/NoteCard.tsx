import "./NoteCard.css";

interface NoteCardProps {
  id: number;
  content: string;
  onDelete: (id: number) => Promise<void>;
}

export const NoteCard = ({ id, content, onDelete }: NoteCardProps) => {
  const handleDelete = async () => {
    try {
      await onDelete(id);
    } catch (err) {
      console.error("Ошибка при удалении заметки:", err);
    }
  };

  return (
    <div className="note-card">
      <p className="note-card__content">{content}</p>
      <button
        className="note-card__delete-btn"
        onClick={handleDelete}
        title="Удалить заметку"
        aria-label="Удалить заметку"
      >
        ×
      </button>
    </div>
  );
};
