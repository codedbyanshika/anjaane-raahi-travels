
import { useParams, Link } from 'react-router-dom'
import { MapPin, Clock, CheckCircle, XCircle, ArrowLeft } from 'lucide-react'

const WHATSAPP_NUMBER = '919876543210' // Demo number

const tourDetails = {
  1: {
    name: 'Sacred Varanasi Experience',
    location: 'Varanasi, Uttar Pradesh',
    duration: '3 Days / 2 Nights',
    price: '₹7,999',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200',
    description: 'Discover the spiritual beauty of Varanasi, one of India’s oldest living cities. Experience its sacred atmosphere, heritage and timeless traditions.',
    highlights: [
      'Explore the famous ghats of Varanasi',
      'Discover the spiritual heritage of the city',
      'Visit historic temples',
      'Experience the local culture',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Varanasi', detail: 'Arrival, hotel check-in and explore the local surroundings.' },
      { day: 'Day 2', title: 'Spiritual Varanasi', detail: 'Explore famous ghats, temples and cultural attractions.' },
      { day: 'Day 3', title: 'Departure', detail: 'Breakfast, check-out and departure.' },
    ],
  },
  2: {
    name: 'Himalayan Escape',
    location: 'Manali, Himachal Pradesh',
    duration: '5 Days / 4 Nights',
    price: '₹12,999',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200',
    description: 'Escape into the beautiful Himalayan landscapes and enjoy the peaceful mountain atmosphere of Manali.',
    highlights: [
      'Enjoy beautiful mountain views',
      'Explore Manali town',
      'Discover local culture',
      'Enjoy scenic nature experiences',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Manali', detail: 'Arrival and hotel check-in.' },
      { day: 'Day 2', title: 'Explore Manali', detail: 'Discover local attractions and scenic surroundings.' },
      { day: 'Day 3', title: 'Mountain Experiences', detail: 'Enjoy the natural beauty of the region.' },
      { day: 'Day 4', title: 'Local Exploration', detail: 'Explore nearby attractions.' },
      { day: 'Day 5', title: 'Departure', detail: 'Breakfast, check-out and departure.' },
    ],
  },
  3: {
    name: 'Royal Rajasthan Journey',
    location: 'Jaipur, Rajasthan',
    duration: '4 Days / 3 Nights',
    price: '₹9,499',
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=1200',
    description: 'Discover Rajasthan’s royal heritage through its magnificent architecture, historic forts and colourful culture.',
    highlights: [
      'Explore historic forts',
      'Discover royal architecture',
      'Experience Rajasthani culture',
      'Visit famous heritage attractions',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Jaipur', detail: 'Arrival and hotel check-in.' },
      { day: 'Day 2', title: 'Royal Heritage', detail: 'Explore historic forts and palaces.' },
      { day: 'Day 3', title: 'Jaipur Exploration', detail: 'Discover the city and its local culture.' },
      { day: 'Day 4', title: 'Departure', detail: 'Breakfast, check-out and departure.' },
    ],
  },
  4: {
    name: 'Kerala Backwater Retreat',
    location: 'Alleppey, Kerala',
    duration: '5 Days / 4 Nights',
    price: '₹15,999',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200',
    description: 'Experience Kerala’s peaceful backwaters, beautiful greenery and relaxing natural surroundings.',
    highlights: [
      'Discover Kerala backwaters',
      'Enjoy beautiful green landscapes',
      'Explore local culture',
      'Experience peaceful nature escapes',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Kerala', detail: 'Arrival and hotel check-in.' },
      { day: 'Day 2', title: 'Backwater Experience', detail: 'Explore the beautiful backwater region.' },
      { day: 'Day 3', title: 'Nature Exploration', detail: 'Discover local landscapes and culture.' },
      { day: 'Day 4', title: 'Leisure Day', detail: 'Enjoy a relaxed day exploring the surroundings.' },
      { day: 'Day 5', title: 'Departure', detail: 'Breakfast, check-out and departure.' },
    ],
  },
  5: {
    name: 'Rishikesh Spiritual Journey',
    location: 'Rishikesh, Uttarakhand',
    duration: '3 Days / 2 Nights',
    price: '₹6,499',
    image: 'https://images.unsplash.com/photo-1588096344356-8b6f7c0f4e1b?w=1200',
    description: 'Discover the peaceful atmosphere of Rishikesh, surrounded by the Himalayas and the sacred Ganga.',
    highlights: [
      'Explore the Ganga riverfront',
      'Discover famous ashrams',
      'Experience local spiritual culture',
      'Enjoy Himalayan surroundings',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Rishikesh', detail: 'Arrival and hotel check-in.' },
      { day: 'Day 2', title: 'Explore Rishikesh', detail: 'Discover local attractions and spiritual places.' },
      { day: 'Day 3', title: 'Departure', detail: 'Breakfast, check-out and departure.' },
    ],
  },
  6: {
    name: 'Ladakh Mountain Adventure',
    location: 'Leh, Ladakh',
    duration: '6 Days / 5 Nights',
    price: '₹18,999',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200',
    description: 'Discover the dramatic mountain landscapes and unique culture of Ladakh on a memorable journey.',
    highlights: [
      'Explore beautiful mountain landscapes',
      'Discover local monasteries',
      'Experience Ladakhi culture',
      'Enjoy scenic photography locations',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Leh', detail: 'Arrival and rest for acclimatisation.' },
      { day: 'Day 2', title: 'Leh Exploration', detail: 'Explore nearby local attractions.' },
      { day: 'Day 3', title: 'Cultural Journey', detail: 'Discover local monasteries and culture.' },
      { day: 'Day 4', title: 'Mountain Exploration', detail: 'Enjoy scenic mountain surroundings.' },
      { day: 'Day 5', title: 'Local Experiences', detail: 'Explore the region at a relaxed pace.' },
      { day: 'Day 6', title: 'Departure', detail: 'Check-out and departure.' },
    ],
  },
}

function TourDetails() {
  const { id } = useParams()
  const tour = tourDetails[id]

  if (!tour) {
    return (
      <main className="min-h-screen bg-[#FAF8F2] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-3xl text-[#14233B] mb-4">
          Tour Not Found
        </h1>
        <Link to="/tours" className="text-[#A77B2D] font-semibold">
          Back to Tours
        </Link>
      </main>
    )
  }

  const message = `Hello Anjaane Raahi Travels! I am interested in the ${tour.name} tour. Please share the complete itinerary, availability and booking details.`
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

  return (
    <main className="bg-[#FAF8F2] min-h-screen">
      <section className="relative h-[420px] md:h-[550px]">
        <img
          src={tour.image}
          alt={tour.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex flex-col justify-end max-w-7xl mx-auto px-6 pb-16 w-full">
          <Link to="/tours" className="text-white text-sm mb-8 flex items-center gap-2">
            <ArrowLeft size={17} /> Back to Tours
          </Link>

          <p className="text-[#D8B66A] uppercase tracking-widest text-sm mb-4">
            Discover Your Journey
          </p>

          <h1 className="font-serif text-4xl md:text-6xl text-white mb-5">
            {tour.name}
          </h1>

          <div className="flex flex-wrap gap-6 text-white text-sm">
            <span className="flex items-center gap-2">
              <MapPin size={17} /> {tour.location}
            </span>
            <span className="flex items-center gap-2">
              <Clock size={17} /> {tour.duration}
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <p className="text-[#A77B2D] uppercase tracking-widest text-xs font-semibold mb-3">
            Tour Overview
          </p>

          <h2 className="font-serif text-3xl text-[#14233B] mb-5">
            About This Journey
          </h2>

          <p className="text-slate-600 leading-8 mb-12">
            {tour.description}
          </p>

          <h2 className="font-serif text-3xl text-[#14233B] mb-6">
            Tour Highlights
          </h2>

          <div className="grid sm:grid-cols-2 gap-4 mb-14">
            {tour.highlights.map((item, index) => (
              <div key={index} className="flex items-start gap-3 text-slate-600">
                <CheckCircle className="text-[#B58A3A] shrink-0" size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <h2 className="font-serif text-3xl text-[#14233B] mb-8">
            Tour Itinerary
          </h2>

          <div className="space-y-6">
            {tour.itinerary.map((item, index) => (
              <div key={index} className="flex gap-5 bg-white p-6 rounded-xl border border-stone-100">
                <div className="shrink-0 bg-[#F5EBD5] text-[#A77B2D] px-4 py-3 rounded-lg font-semibold text-sm h-fit">
                  {item.day}
                </div>

                <div>
                  <h3 className="font-semibold text-[#14233B] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-6">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside>
          <div className="bg-white rounded-2xl p-7 shadow-sm border border-stone-100 sticky top-28">
            <p className="text-slate-500 text-sm mb-2">
              Starting from
            </p>

            <h2 className="text-3xl font-bold text-[#14233B] mb-2">
              {tour.price}
            </h2>
            <p className="text-xs text-slate-400 mb-7">
              Demo price · Final quote subject to confirmation
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-[#C49A48] text-[#14233B] py-4 rounded-full font-semibold hover:bg-[#D8B66A] transition"
            >
              Book Now
            </a>

            <div className="border-t border-stone-100 mt-7 pt-6">
              <h3 className="font-semibold text-[#14233B] mb-4">
                Package Information
              </h3>

              <p className="text-sm text-slate-500 flex items-center gap-2 mb-3">
                <Clock size={16} /> {tour.duration}
              </p>
              <p className="text-sm text-slate-500 flex items-center gap-2">
                <MapPin size={16} /> {tour.location}
              </p>
            </div>

            <p className="text-xs text-slate-400 mt-6 leading-5">
              Package inclusions, exclusions and final pricing will be confirmed by our travel team.
            </p>
          </div>
        </aside>
      </section>
    </main>
  )
}

export default TourDetails
