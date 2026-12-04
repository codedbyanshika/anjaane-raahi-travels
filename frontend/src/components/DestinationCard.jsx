
import { MapPin, ArrowUpRight } from 'lucide-react'

const WHATSAPP_NUMBER = '919876543210' // Demo number

function DestinationCard({ image, name, location, description, price }) {
  const message = `Hello Anjaane Raahi Travels! I am interested in booking the ${name} tour. Please share the itinerary, availability and details.`

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition duration-500">
      <div className="relative h-72 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        <span className="absolute bottom-5 left-5 flex items-center gap-2 text-white text-sm">
          <MapPin size={16} />
          {location}
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-slate-900">{name}</h3>
          <ArrowUpRight className="text-amber-700 shrink-0" />
        </div>

        <p className="text-slate-500 text-sm leading-6 mt-3">
          {description}
        </p>

        <div className="mt-5 pt-4 border-t border-stone-100">
          <p className="text-xs text-slate-500">Starting from</p>
          <p className="text-lg font-bold text-slate-900">{price}</p>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 w-full flex items-center justify-center bg-[#C49A48] text-[#14233B] py-3.5 rounded-full font-semibold text-sm tracking-wide hover:bg-[#D8B66A] hover:scale-[1.02] transition duration-300"
        >
          Book Now
        </a>
      </div>
    </article>
  )
}

export default DestinationCard

