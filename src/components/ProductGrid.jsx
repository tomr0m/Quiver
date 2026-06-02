import BoardCard from './BoardCard'

// Responsive product grid with empty + sort-bar states.
export default function ProductGrid({ boards, count, sort, onSortChange }) {
  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-500">
          <span className="font-bold text-ink-900">{count}</span> גלשנים
        </p>
        <label className="flex items-center gap-2 text-sm text-ink-500">
          מיון:
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="rounded-lg border border-ink-200 bg-white px-3 py-1.5 text-sm font-medium text-ink-800 focus:border-reef-500 focus:outline-none"
          >
            <option value="relevance">מומלצים</option>
            <option value="price-asc">מחיר: מהנמוך לגבוה</option>
            <option value="price-desc">מחיר: מהגבוה לנמוך</option>
            <option value="volume-asc">נפח: קטן לגדול</option>
            <option value="volume-desc">נפח: גדול לקטן</option>
          </select>
        </label>
      </div>

      {boards.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-white/60 py-20 text-center">
          <span className="text-4xl">🏄</span>
          <p className="mt-3 font-display text-lg font-bold text-ink-800">
            אין גלשנים שתואמים לסינון
          </p>
          <p className="mt-1 text-sm text-ink-500">נסו להרחיב את טווח הנפח או לאפס מסננים.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {boards.map((board) => (
            <BoardCard key={board.id} board={board} />
          ))}
        </div>
      )}
    </div>
  )
}
