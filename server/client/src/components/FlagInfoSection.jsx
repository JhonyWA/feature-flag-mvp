import toLocalTime from "../utils/formatLocalDateTime.js";

export default function FlagInfoSection({
  flag,
  onToggleEnabled,
  onDeleteFlag,
  onEditFlag,
}) {
  const roundedScore = Math.round(flag.average_rating ?? 0);

  return (
    <section>
      <div className="flex items-center justify-between gap-6 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">{flag.name}</h1>
          <p className="text-sm text-slate-400 font-mono">Key: {flag.key}</p>
        </div>

        <div className="flex flex-col items-end gap-3">
          {/* Toggle button */}
          <button
            onClick={onToggleEnabled}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all shadow 
              ${
                flag.enabled
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600"
              }`}
          >
            {flag.enabled ? "Enabled" : "Disabled"}
          </button>

          {/* Edit button */}
          <button
            onClick={onEditFlag}
            className="px-4 py-1.5 rounded-lg text-sm font-semibold bg-slate-700 hover:bg-slate-600
                       text-slate-50 shadow flex items-center gap-2 transition-all"
          >
            <span className="text-lg">✏️</span>
            <span>Edit Flag</span>
          </button>

          {/* Delete button */}
          <button
            onClick={onDeleteFlag}
            className="px-4 py-1.5 rounded-lg text-sm font-semibold bg-red-600 hover:bg-red-700 
                       text-white shadow flex items-center gap-2 transition-all"
          >
            <span className="text-lg">🗑️</span>
            <span>Delete Flag</span>
          </button>
        </div>
      </div>

      <div className="card bg-slate-900 border border-slate-800 shadow-lg">
        <div className="card-body space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h2 className="font-semibold mb-1 text-slate-200">Description</h2>
              <p className="text-slate-400">
                {flag.description || "No description provided."}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-slate-300">
                <span className="font-semibold">Created at:</span>{" "}
                {toLocalTime(flag.created_at)}
              </p>
              <p className="text-slate-300">
                <span className="font-semibold">Updated at:</span>{" "}
                {toLocalTime(flag.updated_at)}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={
                    star <= roundedScore ? "text-yellow-400" : "text-slate-700"
                  }
                >
                  ★
                </span>
              ))}
              <span className="text-xs text-slate-400 ml-1">
                {flag.average_rating?.toFixed
                  ? flag.average_rating.toFixed(1)
                  : flag.average_rating ?? "0.0"}
              </span>
            </div>

            <span className="badge badge-outline border-slate-700 text-xs">
              {flag.feedback_count ?? 0} feedbacks
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
