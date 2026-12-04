
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Clock, ArrowRight } from 'lucide-react'

const categories = [
  'All Tours',
  'Spiritual',
  'Hill Stations',
  'Heritage',
  'Nature',
]

const tours = [
  {
    id: 1,
    name: 'Sacred Varanasi Experience',
    location: 'Varanasi, Uttar Pradesh',
    category: 'Spiritual',
    duration: '3 Days / 2 Nights',
    price: '₹7,999',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=900',
  },
  {
    id: 2,
    name: 'Himalayan Escape',
    location: 'Manali, Himachal Pradesh',
    category: 'Hill Stations',
    duration: '5 Days / 4 Nights',
    price: '₹12,999',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900',
  },
  {
    id: 3,
    name: 'Royal Rajasthan Journey',
    location: 'Jaipur, Rajasthan',
    category: 'Heritage',
    duration: '4 Days / 3 Nights',
    price: '₹9,499',
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900',
  },
  {
    id: 4,
    name: 'Kerala Backwater Retreat',
    location: 'Alleppey, Kerala',
    category: 'Nature',
    duration: '5 Days / 4 Nights',
    price: '₹15,999',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900',
  },
  {
    id: 5,
    name: 'Rishikesh Spiritual Journey',
    location: 'Rishikesh, Uttarakhand',
    category: 'Spiritual',
    duration: '3 Days / 2 Nights',
    price: '₹6,499',
    image: 'https://images.unsplash.com/photo-1588096344356-8b6f7c0f4e1b?w=900',
  },
  {
    id: 6,
    name: 'Ladakh Mountain Adventure',
    location: 'Leh, Ladakh',
    category: 'Hill Stations',
    duration: '6 Days / 5 Nights',
    price: '₹18,999',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900',
  },
]

function Tours() {
  const [activeCategory, setActiveCategory] = useState('All Tours')

  const filteredTours =
    activeCategory === 'All Tours'
      ? tours
      : tours.filter((tour) => tour.category === activeCategory)

  return (
    <main className="min-h-screen bg-[#FAF8F2]">
      <section className="bg-[#14233B] text-white px-6 py-24 text-center">
        <p className="text-[#D8B66A] uppercase tracking-[0.3em] text-xs font-semibold mb-5">
          Discover Your Next Journey
        </p>

        <h1 className="font-serif text-4xl md:text-6xl mb-6">
          Explore Our Tours
        </h1>

        <p className="text-stone-300 max-w-2xl mx-auto leading-8">
          From sacred destinations to breathtaking landscapes,
          find a journey that becomes a beautiful memory.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-[#B58A3A] uppercase tracking-widest text-xs font-semibold mb-3">
            Curated Experiences
          </p>

          <h2 className="font-serif text-3xl md:text-4xl text-[#14233B]">
            Find Your Perfect Tour
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition ${
                activeCategory === category
                  ? 'bg-[#14233B] text-white'
                  : 'bg-white text-slate-600 border border-stone-200 hover:border-[#C49A48]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour) => (
            <article
              key={tour.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.name}
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />

                <span className="absolute top-4 left-4 bg-[#C49A48] text-[#14233B] px-4 py-2 rounded-full text-xs font-semibold">
                  {tour.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                  <MapPin size={15} />
                  {tour.location}
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#14233B] mb-4">
                  {tour.name}
                </h3>

                <div className="flex items-center gap-2 text-slate-500 text-sm mb-5">
                  <Clock size={16} />
                  {tour.duration}
                </div>

                <div className="flex items-center justify-between border-t border-stone-100 pt-5">
                  <div>
                    <p className="text-xs text-slate-500">Starting from</p>
                    <p className="text-xl font-bold text-[#14233B]">
                      {tour.price}
                    </p>
                    <p className="text-xs text-slate-400">Demo price</p>
                  </div>

                  <Link
                    to={`/tours/${tour.id}`}
                    className="flex items-center gap-2 bg-[#C49A48] text-[#14233B] px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#D8B66A] transition"
                  >
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Tours
