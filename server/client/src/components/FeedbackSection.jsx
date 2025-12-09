import toLocalTime from "../utils/formatLocalDateTime.js";

export default function FeedbackSection({
  feedbacks,
  currentPage,
  totalPages,
  onPageChange,
  onDeleteFeedback,
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-100">
          Feedback list
        </h2>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>
            Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
          </span>
          <div className="join">
            <button
              className="btn btn-xs join-item"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
            >
              «
            </button>
            <button
              className="btn btn-xs join-item"
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
            >
              »
            </button>
          </div>
        </div>
      </div>

      {feedbacks.length === 0 ? (
        <div className="text-sm text-slate-500 border border-dashed border-slate-700 rounded-lg p-4 text-center">
          No feedbacks on this page.
        </div>
      ) : (
        <div className="space-y-2">
          {feedbacks.map((fb) => (
            <div
              key={fb.id}
              className="flex gap-3 border border-slate-800 bg-slate-900 rounded-lg p-3 items-start"
            >
              <div className="flex flex-col items-center mt-1">
                <span className="text-yellow-400 text-sm">
                  {"★".repeat(fb.rating)}
                </span>
                <span className="text-[10px] text-slate-500 mt-1">
                  {fb.rating}/5
                </span>
              </div>

              <div className="flex-1">
                <p className="text-sm text-slate-100">
                  {fb.comment}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {toLocalTime(fb.created_at)}
                </p>
              </div>

              <button
                className="btn btn-ghost btn-xs text-slate-400 hover:text-error"
                onClick={() => onDeleteFeedback(fb.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}