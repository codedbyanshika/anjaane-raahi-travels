
import { useState } from 'react'
import { Menu, X, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Tours', path: '/tours' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          <Compass size={30} className="text-amber-700" />
          <span className="text-xl font-bold tracking-wide text-slate-900">
            Anjaane Raahi
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium text-slate-700 hover:text-amber-700 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          to="/tours"
          className="hidden md:inline-flex bg-slate-900 text-white px-6 py-3 rounded-full text-sm hover:bg-amber-700 transition"
        >
          Explore Trips
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-900"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4 bg-white">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-slate-700 hover:text-amber-700"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
