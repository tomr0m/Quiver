import { useParams, Link } from 'react-router-dom'
import boards from '../data/boardsData.json'
import { brandBySlug } from '../data/brandsData'
import BoardBrowser from '../components/BoardBrowser'
import BrandLogo from '../components/BrandLogo'

export default function BrandPage() {
  const { slug } = useParams()
  const brand = brandBySlug[slug]

  if (!brand) {
    return (
      <div className="container-q py-32 text-center">
        <h1 className="font-display text-2xl font-bold text-ink-900">מותג לא נמצא</h1>
        <Link to="/" className="mt-4 inline-block text-reef-600 hover:underline">
          ← חזרה לקטלוג
        </Link>
      </div>
    )
  }

  const brandBoards = boards.filter((b) => b.brandSlug === slug)

  return (
    <div>
      {/* Full-width hero */}
      <section className="relative h-[420px] overflow-hidden md:h-[480px]">
        <img
          src={brand.hero}
          alt={brand.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${brand.accent}f2 0%, ${brand.accent}66 45%, transparent 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-ink-950/30" />

        <div className="container-q relative flex h-full flex-col justify-end pb-12">
          <Link
            to="/"
            className="mb-auto mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-black/30 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-black/50"
          >
            <span>→</span> כל המותגים
          </Link>

          <div className="flex items-center gap-4">
            <BrandLogo
              brand={brand}
              className="h-16 w-16 rounded-2xl text-3xl shadow-lg"
              imgClassName="p-2.5"
            />
            <div>
              <p className="text-sm font-semibold text-white/80">{brand.shaper}</p>
              <h1 className="font-display text-4xl font-extrabold text-white md:text-6xl">
                {brand.name}
              </h1>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-base font-medium text-white/90 md:text-lg">
            {brand.tagline}
          </p>
        </div>
      </section>

      {/* Brand intro */}
      <section className="border-b border-ink-100 bg-white">
        <div className="container-q flex flex-col gap-3 py-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-ink-600">{brand.blurb}</p>
          <span className="shrink-0 rounded-full bg-foam px-4 py-2 text-sm font-bold text-ink-700">
            {brandBoards.length} גלשנים זמינים
          </span>
        </div>
      </section>

      {/* In-page brand filters + grid */}
      <section className="container-q py-10">
        <BoardBrowser boards={boards} lockBrand={slug} />
      </section>
    </div>
  )
}
