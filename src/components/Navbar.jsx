import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { brands } from '../data/brandsData'

export default function Navbar() {
  const [brandsOpen, setBrandsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Close menus on navigation.
  const closeAll = () => {
    setBrandsOpen(false)
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-sand/80 backdrop-blur-md">
      <nav className="container-q flex h-16 items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" onClick={closeAll} className="flex items-center gap-2.5">
          <Logo />
          <span className="font-display text-2xl font-extrabold tracking-tight text-ink-900">
            Quiver
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          <TopLink to="/" label="קטלוג" exact />

          <div
            className="relative"
            onMouseEnter={() => setBrandsOpen(true)}
            onMouseLeave={() => setBrandsOpen(false)}
          >
            <button className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-semibold text-ink-600 transition-colors hover:text-ink-900">
              מותגים
              <Chevron open={brandsOpen} />
            </button>
            {brandsOpen && (
              <div className="absolute right-0 top-full w-64 pt-2">
                <div className="overflow-hidden rounded-xl border border-ink-100 bg-white shadow-xl">
                  {brands.map((b) => (
                    <Link
                      key={b.slug}
                      to={`/brand/${b.slug}`}
                      onClick={closeAll}
                      className="flex flex-col gap-0.5 border-b border-ink-50 px-4 py-3 transition-colors last:border-0 hover:bg-foam"
                    >
                      <span className="font-display text-sm font-bold text-ink-900">
                        {b.name}
                      </span>
                      <span className="text-xs text-ink-400">{b.shaper}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="hidden rounded-lg bg-ink-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-reef-600 sm:inline-block"
          >
            פרסום גלשן
          </Link>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg p-2 text-ink-700 md:hidden"
            aria-label="תפריט"
          >
            <Burger open={mobileOpen} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-ink-100 bg-sand md:hidden">
          <div className="container-q space-y-1 py-4">
            <MobileLink to="/" label="קטלוג ראשי" onClick={closeAll} />
            <p className="px-2 pt-3 pb-1 text-xs font-bold uppercase tracking-wide text-ink-400">
              מותגים
            </p>
            {brands.map((b) => (
              <MobileLink
                key={b.slug}
                to={`/brand/${b.slug}`}
                label={b.name}
                onClick={closeAll}
              />
            ))}
            <Link
              to="/"
              onClick={closeAll}
              className="mt-3 block rounded-lg bg-ink-900 px-4 py-2.5 text-center text-sm font-bold text-white"
            >
              פרסום גלשן
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

function TopLink({ to, label, exact }) {
  return (
    <NavLink
      to={to}
      end={exact}
      className={({ isActive }) =>
        `rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
          isActive ? 'text-ink-900' : 'text-ink-600 hover:text-ink-900'
        }`
      }
    >
      {label}
    </NavLink>
  )
}

function MobileLink({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `block rounded-lg px-2 py-2.5 text-sm font-semibold ${
          isActive ? 'bg-foam text-ink-900' : 'text-ink-700'
        }`
      }
    >
      {label}
    </NavLink>
  )
}

function Logo() {
  return (
    <svg className="h-8 w-8" viewBox="0 0 32 32" aria-hidden>
      <rect width="32" height="32" rx="7" fill="#0b1622" />
      <path d="M16 5c-3 6-7 9-7 14a7 7 0 0 0 14 0c0-5-4-8-7-14z" fill="#34d8c4" />
      <circle cx="16" cy="20" r="2.2" fill="#0b1622" />
    </svg>
  )
}

function Chevron({ open }) {
  return (
    <svg
      className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

function Burger({ open }) {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  )
}
