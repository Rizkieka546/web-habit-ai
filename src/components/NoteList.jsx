import { AnimatePresence } from "framer-motion";
import NoteItem from "./NoteItem";

export default function NoteList({ notes, onDeleteNote, onEditNote }) {
  if (notes.length === 0)
    return <p className="text-center text-slate-500">Tidak ada catatan.</p>;

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {notes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            onDelete={onDeleteNote}
            onEdit={onEditNote}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
