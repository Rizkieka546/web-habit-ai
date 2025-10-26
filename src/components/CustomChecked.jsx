import { useState } from "react";
import { Trash2 } from "lucide-react"; // ikon delete modern

export default function CustomCheckbox() {
  const [checked, setChecked] = useState(false);
  const [visible, setVisible] = useState(true);

  if (!visible) return null; // jika dihapus, elemen hilang dari tampilan

  return (
    <label className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer select-none">
      {/* Bagian kiri: checkbox + label */}
      <div
        className="flex items-center space-x-3"
        onClick={() => setChecked(!checked)}
      >
        <div
          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-300
            ${
              checked
                ? "bg-emerald-500 border-emerald-500"
                : "border-gray-400 bg-white"
            }`}
        >
          {checked && <span className="text-white text-sm">✓</span>}
        </div>

        <span
          className={`text-lg font-medium transition-all ${
            checked ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          Ngoding 1 Jam
        </span>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation()
          setVisible(false);
        }}
        className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-gray-700 transition-all"
        title="Hapus kebiasaan"
      >
        <Trash2 size={18} />
      </button>
    </label>
  );
}
