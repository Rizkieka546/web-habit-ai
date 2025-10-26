import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import CategoryFilter from "./components/CategoryFilter";
import { useNotes } from "./hooks/useNotes";
import { useTheme } from "./context/ThemeContext";

export default function App() {
  const {
    notes,
    addNote,
    deleteNote,
    editNote,
    search,
    setSearch,
    filterCategory,
    setFilterCategory,
  } = useNotes();

  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        theme === "dark"
          ? "bg-gradient-to-br from-gray-900 via-black to-gray-950"
          : "bg-gradient-to-br from-emerald-100 via-white to-emerald-50"
      } p-6`}
    >
      <div className="max-w-2xl mx-auto bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-emerald-100 dark:border-gray-800">
        <Header />
        <SearchBar search={search} setSearch={setSearch} />
        <CategoryFilter
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
        />
        <NoteForm onAddNote={addNote} />
        <NoteList notes={notes} onDeleteNote={deleteNote} onEditNote={editNote} />
      </div>
    </div>
  );
}
