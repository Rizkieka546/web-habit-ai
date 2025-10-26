import { useState } from "react";

export default function NoteForm({ onAddNote }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Umum");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddNote(text, category);
    setText("");
    setCategory("Umum");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tulis catatan..."
        className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-400"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-2 border rounded-md focus:ring-2 focus:ring-emerald-400"
      >
        <option value="Umum">Umum</option>
        <option value="Pekerjaan">Pekerjaan</option>
        <option value="Pribadi">Pribadi</option>
        <option value="Belajar">Belajar</option>
      </select>
      <button
        type="submit"
        className="px-4 py-2 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition"
      >
        Tambah
      </button>
    </form>
  );
}
