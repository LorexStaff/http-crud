import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const DEFAULT_NOTES = [
  { id: 1, content: "Это первая заметка по умолчанию." },
  { id: 2, content: "Попробуйте добавить свою заметку." },
  { id: 3, content: "Удалите эту заметку, если хотите." },
];

let notes = [...DEFAULT_NOTES];
let nextId = 4;

app.get("/notes", (req, res) => {
  res.json(notes);
});

app.post("/notes", (req, res) => {
  const { content } = req.body;
  if (!content || typeof content !== "string") {
    return res.status(400).json({ error: "content is required (string)" });
  }
  const note = { id: nextId++, content };
  notes.push(note);
  res.status(201).json(note);
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex((n) => n.id === id);
  if (index === -1) {
    return res.status(404).end();
  }
  notes.splice(index, 1);
  res.status(204).end();
});

const PORT = process.env.PORT || 7070;
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
  console.log(`Загружено ${notes.length} заметок по умолчанию`);
});
