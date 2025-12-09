export default function SearchBar({search, setSearch, textPlaceholder}) {
    return (
        <div className="flex-1 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
                🔍
              </span>
              <input
                type="text"
                placeholder={textPlaceholder}
                className="input input-bordered w-full bg-slate-900 border-slate-700 pl-9 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
    )
}