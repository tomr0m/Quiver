import { Link } from 'react-router-dom'
import boards from '../data/boardsData.json'
import { brands } from '../data/brandsData'
import BoardBrowser from '../components/BoardBrowser'
import BrandLogo from '../components/BrandLogo'
import { isNew } from '../lib/constants'

export default function CatalogPage() {
  const total = boards.length
  const usedCount = boards.filter((b) => !isNew(b.condition)).length

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-100 bg-ink-950">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=2200&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-ink-950 via-ink-950/70 to-ink-950/30" />
        <div className="container-q relative py-20 md:py-28">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-reef-400">
            מרקטפלייס הגלשנים של ישראל
          </p>
          <h1 className="max-w-2xl font-display text-4xl font-extrabold leading-tight text-white md:text-6xl">
            כל הגלשנים. <span className="text-reef-400">מותג אחד בכל פעם.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-200">
            דגמי פרפורמנס, רטרו, ספוגים ויד שנייה מכל החברות המובילות. מצאו את השילוב
            המדויק של נפח, מידה ומצב, ותפסו את הגל הבא שלכם.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              {total} גלשנים זמינים
            </span>
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              {usedCount} יד שנייה מגולשים
            </span>
          </div>
        </div>
      </section>

      {/* Brand strip */}
      <section className="border-b border-ink-100 bg-white">
        <div className="container-q flex gap-3 overflow-x-auto py-5">
          {brands.map((b) => (
            <Link
              key={b.slug}
              to={`/brand/${b.slug}`}
              className="group flex shrink-0 items-center gap-3 rounded-xl border border-ink-100 bg-sand px-4 py-3 transition-colors hover:border-ink-300"
            >
              <BrandLogo
                brand={b}
                className="h-9 w-9 rounded-lg"
                imgClassName="p-1.5"
              />
              <span className="whitespace-nowrap font-display text-sm font-bold text-ink-800 group-hover:text-ink-950">
                {b.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Catalog */}
      <section className="container-q py-10">
        <BoardBrowser boards={boards} />
      </section>
    </div>
  )
}
