// Brand metadata — drives the navbar dropdown and the dedicated brand hero pages.
// `slug` is used in the URL (/brand/:slug) and as the link between a board and its brand.

export const brands = [
  {
    slug: 'channel-islands',
    name: 'Channel Islands',
    shaper: 'Al Merrick',
    brandLogoUrl: 'https://logo.clearbit.com/cisurfboards.com',
    tagline: 'Channel Islands — דיוק קליפורני בכל ליטר מאז 1969',
    blurb:
      'הגלשנים שעיצבו את הגלישה התחרותית המודרנית. אל מריק בונה מהירות, תגובה ושליטה לכל תנאי.',
    // Action / high-performance vibe
    hero: 'https://images.unsplash.com/photo-1502933691298-84fc14542831?auto=format&fit=crop&w=2000&q=80',
    accent: '#0c4a6e',
  },
  {
    slug: 'lost',
    name: 'Lost Surfboards',
    shaper: 'Matt "Mayhem" Biolos',
    brandLogoUrl: 'https://logo.clearbit.com/lostsurfboards.net',
    tagline: 'Lost Surfboards — Shaping high-performance fun since 1993',
    blurb:
      'מ-Mayhem עם אטיטיוד. גלשנים מהירים, משוחררים וכייפיים שתוכננו לגלוש מהר ולחייך רחב.',
    hero: 'https://images.unsplash.com/photo-1455729552865-3658a5d39692?auto=format&fit=crop&w=2000&q=80',
    accent: '#b91c1c',
  },
  {
    slug: 'pyzel',
    name: 'Pyzel Surfboards',
    shaper: 'Jon Pyzel',
    brandLogoUrl: 'https://logo.clearbit.com/pyzelsurfboards.com',
    tagline: 'Pyzel — Built for the best waves on earth',
    blurb:
      'הגלשנים מתחת לרגליו של ג׳ון ג׳ון פלורנס. כוח, נשיאה (drive) ואמון בגלים גדולים וקטנים כאחד.',
    // Sharp action shot
    hero: 'https://images.unsplash.com/photo-1517176118179-65244903d13c?auto=format&fit=crop&w=2000&q=80',
    accent: '#0f766e',
  },
  {
    slug: 'firewire',
    name: 'Firewire Surfboards',
    shaper: 'Daniel "Tomo" Thomson & co.',
    brandLogoUrl: 'https://logo.clearbit.com/firewiresurfboards.com',
    tagline: 'Firewire — Ride the future, sustainably',
    blurb:
      'טכנולוגיית בנייה חדשנית, פלוטציה גבוהה וקיימות. הגלשנים שמרגישים חיים מתחת לרגליים.',
    hero: 'https://images.unsplash.com/photo-1531722569936-825d3dd91b15?auto=format&fit=crop&w=2000&q=80',
    accent: '#c2410c',
  },
  {
    slug: 'catch-surf',
    name: 'Catch Surf',
    shaper: 'Odysea',
    brandLogoUrl: 'https://logo.clearbit.com/catchsurf.com',
    tagline: 'Catch Surf — Just have fun.',
    blurb:
      'גלשני ספוג צבעוניים שלא לוקחים את עצמם יותר מדי ברצינות. כיף טהור לכל גיל ולכל גל.',
    // Sunny, colorful summer vibe
    hero: 'https://images.unsplash.com/photo-1530870110042-98b2cb110834?auto=format&fit=crop&w=2000&q=80',
    accent: '#ea580c',
  },
]

export const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]))
