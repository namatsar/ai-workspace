"use client";
import { useState } from "react";
import { useNotes } from "@/features/notes/use-notes";

export default function NotesPage() {
  const { notes, addNote, deleteNote } = useNotes();
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addNote({
      id: Date.now().toString(),
      title,
      content: "",
      updatedAt: new Date().toISOString(),
    });
    setTitle("");
  };

  const filteredNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Notes</h1>
      <div className="flex gap-4 mb-6">
        <form onSubmit={handleSubmit} className="flex gap-2 flex-1">
          <input
            className="border p-2 rounded flex-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New note title..."
          />
          <button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded">
            Add
          </button>
        </form>
        <input
          className="border p-2 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredNotes.map((n) => (
          <div key={n.id} className="p-4 bg-white border rounded shadow-sm flex justify-between items-center">
            <h3 className="font-bold">{n.title}</h3>
            <button onClick={() => deleteNote(n.id)} className="text-xs text-red-500">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
