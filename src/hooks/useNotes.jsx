import { useState, useEffect, useMemo, useCallback } from "react";

export function useNotes() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("Semua");

  const addNote = useCallback((text, category) => {
    if (!text.trim()) return;
    const newNote = { id: Date.now(), text, category };
    setNotes((prev) => [newNote, ...prev]);
  }, []);

  const deleteNote = useCallback((id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  const editNote = useCallback((id, newText) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, text: newText } : note))
    );
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchSearch = note.text
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchCategory =
        filterCategory === "Semua" || note.category === filterCategory;
      return matchSearch && matchCategory;
    });
  }, [notes, search, filterCategory]);

  return {
    notes: filteredNotes,
    addNote,
    deleteNote,
    editNote,
    search,
    setSearch,
    filterCategory,
    setFilterCategory,
  };
}
