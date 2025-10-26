export default function CategoryFilter({ filterCategory, setFilterCategory }) {
  return (
    <div className="mb-4 flex justify-end">
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
        className="p-2 border rounded-md focus:ring-2 focus:ring-emerald-400"
      >
        <option value="Semua">Semua</option>
        <option value="Umum">Umum</option>
        <option value="Pekerjaan">Pekerjaan</option>
        <option value="Pribadi">Pribadi</option>
        <option value="Belajar">Belajar</option>
      </select>
    </div>
  );
}
