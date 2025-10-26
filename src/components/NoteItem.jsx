import { motion } from "framer-motion";
import { useState } from "react";

export default function NoteItem({ note, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(note.text);

    const handleEdit = () => {
        if (isEditing && newText.trim()) {
            onEdit(note.id, newText);
        }
        setIsEditing(!isEditing);
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-between p-3 bg-slate-100 rounded-lg shadow-sm"
        >
            {isEditing ? (
                <input
                    type="text"
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-400 mr-3"
                />
            ) : (
                <span className="flex-1 text-slate-800 mr-3">
                    <span className="font-medium text-emerald-600">{note.category}:</span> {note.text}
                </span>

            )}

            <div className="flex space-x-2">
                <button
                    onClick={handleEdit}
                    className="px-3 py-1 bg-emerald-500 text-white rounded-md text-sm transition-all duration-300 hover:bg-emerald-600 hover:scale-105"
                >
                    {isEditing ? "Simpan" : "Edit"}
                </button>

                <button
                    onClick={() => onDelete(note.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600 transition"
                >
                    Hapus
                </button>
            </div>
        </motion.div>
    );
}
