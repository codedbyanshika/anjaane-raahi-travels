import DestinationCard from '../components/DestinationCard'

const destinations = [
  {
    name: 'Manali',
    location: 'Himachal Pradesh, India',
    description: 'Discover mountain views, peaceful valleys and unforgettable escapes.',
    price: '₹8,999',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Jaipur',
    location: 'Rajasthan, India',
    description: 'Experience royal architecture, colourful streets and rich heritage.',
    price: '₹6,499',
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Kerala',
    location: 'Kerala, India',
    description: 'Relax among beautiful backwaters, greenery and peaceful landscapes.',
    price: '₹11,999',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Udaipur',
    location: 'Rajasthan, India',
    description: 'Explore lakeside palaces and the charm of the City of Lakes.',
    price: '₹7,499',
    image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Rishikesh',
    location: 'Uttarakhand, India',
    description: 'Find riverside serenity and beautiful Himalayan surroundings.',
    price: '₹5,999',
    image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Ladakh',
    location: 'Ladakh, India',
    description: 'Witness dramatic mountains and extraordinary high-altitude scenery.',
    price: '₹16,999',
    image: 'https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?auto=format&fit=crop&w=900&q=85',
  },
]

function Destinations() {
  return (
    <main className="bg-stone-50 min-h-screen">

      <section className="bg-slate-950 text-white py-24 px-6 text-center">
        <p className="text-amber-400 uppercase tracking-[0.3em] text-xs font-bold mb-5">
          Explore the World
        </p>

        <h1 className="text-4xl md:text-6xl font-semibold">
          Find Your Next <span className="text-amber-400 italic">Escape.</span>
        </h1>

        <p className="text-slate-300 max-w-2xl mx-auto mt-6 leading-8">
          From peaceful mountain retreats to vibrant cultural cities,
          discover places that make every journey memorable.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-amber-700 uppercase tracking-widest text-xs font-bold mb-3">
              Handpicked for you
            </p>
            <h2 className="text-3xl font-semibold text-slate-900">
              Explore Destinations
            </h2>
          </div>

          <p className="text-slate-500 text-sm">
            Discover your next unforgettable journey
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.name}
              {...destination}
            />
          ))}
        </div>
      </section>

    </main>
  )
}

export default Destinations