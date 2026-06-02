import { Link } from 'react-router-dom'
import { brands } from '../data/brandsData'

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink-100 bg-white">
      <div className="container-q grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <span className="font-display text-xl font-extrabold text-ink-900">Quiver</span>
          <p className="mt-2 max-w-xs text-sm text-ink-500">
            מרקטפלייס הגלשנים של ישראל — חדש ויד שנייה, מהמותגים הטובים בעולם, במקום אחד.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold text-ink-900">מותגים</h4>
          <ul className="space-y-2 text-sm text-ink-500">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link to={`/brand/${b.slug}`} className="hover:text-reef-600">
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold text-ink-900">מרקטפלייס</h4>
          <ul className="space-y-2 text-sm text-ink-500">
            <li><Link to="/" className="hover:text-reef-600">כל הגלשנים</Link></li>
            <li><span className="cursor-default">גלשנים חדשים</span></li>
            <li><span className="cursor-default">יד שנייה</span></li>
            <li><span className="cursor-default">פרסום גלשן</span></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold text-ink-900">צרו קשר</h4>
          <ul className="space-y-2 text-sm text-ink-500">
            <li>hello@quiver.co.il</li>
            <li>תל אביב, ישראל</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-50 py-5">
        <p className="container-q text-xs text-ink-400">
          © {new Date().getFullYear()} Quiver · פרוטוטייפ הדגמה. כל שמות המותגים שייכים לבעליהם.
        </p>
      </div>
    </footer>
  )
}
