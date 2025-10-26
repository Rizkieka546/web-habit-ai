export default function Checked({done, setDone}) {
    return (
        <div className="flex flex-row justify-start items-center gap-1">
            <div className="flex-1">
                <input
                    type="checkbox"
                    checked={done}
                    onChange={() => setDone(!done)}
                    className="w-4 h-4 mr-2 accent-emerald-500 cursor-pointer"
                />
                <span className={`font-medium ${done ? "line-through text-gray-400" : "text-gray-800"}`}>
                    Belajar
                </span>
            </div>
            <button className="bg-red-500 px-4 py-1 rounded-lg cursor-pointer">Hapus</button>
        </div>
    )
}