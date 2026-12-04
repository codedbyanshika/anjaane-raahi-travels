import { Link } from 'react-router-dom'
import { Compass, Camera, Users, Mail } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">

        <div>
          <div className="flex items-center gap-2 mb-5">
            <Compass size={28} className="text-amber-500" />
            <h2 className="text-xl font-bold">Anjaane Raahi</h2>
          </div>
          <p className="text-slate-400 leading-7 max-w-sm">
            Discover new places, collect unforgettable memories and
            experience journeys beyond the ordinary.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-5">Quick Links</h3>
          <div className="flex flex-col gap-3 text-slate-400">
            <Link to="/">Home</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-5">Stay Connected</h3>
          <p className="text-slate-400 mb-5">
            Get travel inspiration and updates.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" aria-label="Instagram"><Camera /></a>
            <a href="#" aria-label="Facebook"><Users /></a>
            <a href="mailto:hello@anjaaneraahi.com" aria-label="Email"><Mail /></a>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-14 pt-6 border-t border-slate-800 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Anjaane Raahi. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer