export default function SearchBar({search, setSearch}) {
    return (
        <div className="mb-4">
            <input 
                type="text"            
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari catatan...."
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:border-none focus:ring-emerald-500"
            />
        </div>
    )
}