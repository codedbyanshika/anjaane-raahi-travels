import { Link } from 'react-router-dom'
import { Compass, ArrowLeft } from 'lucide-react'

function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-stone-50 px-6 text-center">
      <div>
        <Compass size={48} className="text-amber-700 mx-auto mb-6" />

        <h1 className="text-8xl font-bold text-slate-900">404</h1>

        <h2 className="text-2xl font-semibold text-slate-900 mt-5">
          Looks like you've lost your way.
        </h2>

        <p className="text-slate-500 mt-4 mb-8">
          The page you're looking for doesn't exist.
          Let's get you back on track.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full hover:bg-amber-700 transition"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </main>
  )
}

export default NotFound