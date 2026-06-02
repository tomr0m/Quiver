import { Link } from 'react-router-dom'
import ConditionBadge from './ConditionBadge'
import { formatPrice, isNew } from '../lib/constants'

// Premium product card. Image, model + brand, key specs, price and a
// prominent new/used badge.
export default function BoardCard({ board }) {
  const _new = isNew(board.condition)

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ink-200 hover:shadow-[0_20px_40px_-20px_rgba(11,22,34,0.35)]">
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-foam">
        <img
          src={board.imageUrl}
          alt={`${board.brand} ${board.modelName}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute top-3 right-3">
          <ConditionBadge condition={board.condition} />
        </div>
        {!_new && (
          <div className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink-600 backdrop-blur">
            יד שנייה · {board.seller}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <Link
            to={`/brand/${board.brandSlug}`}
            className="text-xs font-semibold uppercase tracking-wide text-reef-600 hover:text-reef-500"
          >
            {board.brand}
          </Link>
          <h3 className="font-display text-lg font-bold leading-tight text-ink-900">
            {board.modelName}
          </h3>
        </div>

        <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[13px] text-ink-600">
          <div className="col-span-2 flex items-center gap-1.5">
            <SpecIcon />
            <span className="font-mono text-ink-700">{board.dimensions}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-ink-400">נפח</span>
            <span className="font-semibold text-ink-800">{board.volume} ל׳</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-ink-400">סוג</span>
            <span className="font-semibold text-ink-800">{board.type}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-ink-400">סנפירים</span>
            <span className="font-semibold text-ink-800">{board.finSetup}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-ink-400">מערכת</span>
            <span className="font-semibold text-ink-800">{board.finSystem}</span>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <span className="font-display text-xl font-extrabold text-ink-900">
              {formatPrice(board.price)}
            </span>
            <p className="text-[11px] text-ink-400">{board.location}</p>
          </div>
          <span className="rounded-lg bg-ink-900 px-3 py-2 text-xs font-bold text-white transition-colors group-hover:bg-reef-600">
            לפרטים
          </span>
        </div>
      </div>
    </article>
  )
}

function SpecIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 text-ink-300"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M4 20L20 4M9 4h11v11" />
    </svg>
  )
}
