import { useState } from 'react'

// Renders a brand's real logo on a clean white tile (object-contain so the
// logo never distorts or crops). No generic letter is shown. If an external
// logo ever fails to load, we fall back to a neutral wave glyph — never an
// initial — so the UI stays professional.
export default function BrandLogo({ brand, className = '', imgClassName = '' }) {
  const [failed, setFailed] = useState(false)

  return (
    <span
      className={`flex items-center justify-center overflow-hidden border border-ink-100 bg-white ${className}`}
    >
      {failed || !brand.brandLogoUrl ? (
        <WaveGlyph color={brand.accent} />
      ) : (
        <img
          src={brand.brandLogoUrl}
          alt={`${brand.name} logo`}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-contain ${imgClassName}`}
        />
      )}
    </span>
  )
}

function WaveGlyph({ color = '#0b1622' }) {
  return (
    <svg className="h-3/5 w-3/5" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        d="M16 5c-3 6-7 9-7 14a7 7 0 0 0 14 0c0-5-4-8-7-14z"
        fill={color}
      />
      <circle cx="16" cy="20" r="2.2" fill="#fff" />
    </svg>
  )
}
