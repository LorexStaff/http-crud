import type { Note } from "./types";

const BASE_URL = "http://localhost:7070/notes";

export const fetchNotes = async (): Promise<Note[]> => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch notes");
  return res.json();
};

export const createNote = async (content: string): Promise<void> => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: 0, content }),
  });
  if (!res.ok) throw new Error("Failed to create note");
};

export const deleteNote = async (id: number): Promise<void> => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete note");
};
