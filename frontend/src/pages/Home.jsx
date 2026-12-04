
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  MapPin,
  Compass,
  ShieldCheck,
  Headphones,
  Sparkles,
  Star,
  Landmark,
  Mountain,
  Waves,
} from 'lucide-react'

const destinations = [
  {
    name: 'Rajasthan',
    place: 'Jaipur, Udaipur & Jaisalmer',
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=85',
    category: 'Heritage & Culture',
  },
  {
    name: 'Himachal Pradesh',
    place: 'Manali & Shimla',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=85',
    category: 'Mountains & Nature',
  },
  {
    name: 'Kerala',
    place: 'Munnar & Alleppey',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=85',
    category: 'Nature & Retreats',
  },
]

const experiences = [
  {
    icon: Landmark,
    title: 'Spiritual Journeys',
    description: 'Meaningful journeys to India’s sacred destinations.',
  },
  {
    icon: Mountain,
    title: 'Mountain Escapes',
    description: 'Discover peaceful hill stations and scenic landscapes.',
  },
  {
    icon: Waves,
    title: 'Leisure Holidays',
    description: 'Relax, explore and enjoy memorable holidays.',
  },
]

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Thoughtful Planning',
    description: 'Travel experiences designed around your journey.',
  },
  {
    icon: Headphones,
    title: 'Personal Assistance',
    description: 'A dedicated point of contact for your enquiries.',
  },
  {
    icon: Sparkles,
    title: 'Memorable Experiences',
    description: 'Discover destinations beyond the usual routes.',
  },
]

function Home() {
  return (
    <main className="bg-[#FAF8F2]">

      {/* HERO */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2000&q=90"
          alt="Beautiful mountain landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#101C32]/65" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 w-full">
          <div className="max-w-3xl">

            <p className="flex items-center gap-3 text-[#D8B66A] uppercase tracking-[0.3em] text-xs font-semibold mb-8">
              <Compass size={19} />
              Discover India, Discover Yourself
            </p>

            <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif leading-[1.12]">
              Har Safar Ki
              <br />
              <span className="italic text-[#D8B66A]">
                Ek Nayi Kahani.
              </span>
            </h1>

            <p className="text-white/80 text-base md:text-lg leading-8 mt-8 max-w-xl">
              From sacred destinations to breathtaking landscapes,
              discover journeys that become memories for a lifetime.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                to="/destinations"
                className="inline-flex items-center gap-3 bg-[#C49A48] text-[#101C32] px-7 py-4 text-sm font-semibold hover:bg-[#D8B66A] transition"
              >
                Explore Journeys
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center border border-white/60 text-white px-7 py-4 text-sm hover:bg-white hover:text-[#101C32] transition"
              >
                Discover Our Story
              </Link>
            </div>

          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden md:block text-white/80 text-xs tracking-widest uppercase">
          Every journey tells a story
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>
            <p className="text-[#A77B32] uppercase tracking-[0.25em] text-xs font-bold mb-5">
              Welcome to Anjaane Raahi
            </p>

            <h2 className="font-serif text-4xl md:text-6xl text-[#14233B] leading-tight">
              More Than a
              <br />
              <span className="italic text-[#A77B32]">Destination.</span>
              <br />
              A Feeling.
            </h2>

            <p className="text-slate-600 leading-8 mt-7 max-w-lg">
              We believe every journey has a story waiting to unfold.
              Explore India's rich heritage, peaceful landscapes and
              extraordinary experiences with Anjaane Raahi Travels.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 mt-8 text-[#A77B32] font-semibold text-sm"
            >
              Know Our Story <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=85"
              alt="Indian architectural heritage"
              className="w-full h-[420px] object-cover"
            />
            <div className="absolute -bottom-5 -left-5 bg-[#14233B] text-white p-6 hidden md:block">
              <p className="font-serif text-2xl text-[#D8B66A]">
                Incredible India
              </p>
              <p className="text-xs text-white/70 mt-2 tracking-wider">
                CULTURE · HERITAGE · EXPERIENCES
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <p className="text-[#A77B32] uppercase tracking-[0.25em] text-xs font-bold mb-4">
              Explore Incredible India
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#14233B]">
              Journeys Worth Taking
            </h2>
            <p className="text-slate-500 mt-5">
              Discover places that leave a lasting impression.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {destinations.map((destination) => (
              <Link
                to="/destinations"
                key={destination.name}
                className="group"
              >
                <div className="relative h-[390px] overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101C32]/90 via-transparent to-transparent" />

                  <div className="absolute bottom-7 left-7 right-7 text-white">
                    <p className="text-[#D8B66A] text-xs uppercase tracking-widest mb-3">
                      {destination.category}
                    </p>
                    <h3 className="font-serif text-3xl">
                      {destination.name}
                    </h3>
                    <p className="text-white/75 text-sm mt-2">
                      {destination.place}
                    </p>
                    <span className="inline-flex items-center gap-2 mt-5 text-sm">
                      Explore Destination <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-3 border border-[#14233B] text-[#14233B] px-8 py-4 text-sm hover:bg-[#14233B] hover:text-white transition"
            >
              View All Destinations <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="py-24 bg-[#F1EDE3]">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <p className="text-[#A77B32] uppercase tracking-[0.25em] text-xs font-bold mb-4">
              Travel Your Way
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#14233B]">
              Find Your Kind of Journey
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {experiences.map((experience) => {
              const Icon = experience.icon

              return (
                <div
                  key={experience.title}
                  className="bg-[#FAF8F2] p-9 text-center border border-[#E4DCCB] hover:-translate-y-2 transition duration-300"
                >
                  <Icon size={38} className="text-[#A77B32] mx-auto mb-6" />
                  <h3 className="font-serif text-2xl text-[#14233B]">
                    {experience.title}
                  </h3>
                  <p className="text-slate-500 leading-7 mt-4 text-sm">
                    {experience.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-[#14233B] text-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="max-w-2xl mb-14">
            <p className="text-[#D8B66A] uppercase tracking-[0.25em] text-xs font-bold mb-4">
              The Anjaane Raahi Difference
            </p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              Every Detail Matters.
              <span className="italic text-[#D8B66A]"> Every Journey Counts.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {benefits.map((benefit) => {
              const Icon = benefit.icon

              return (
                <div key={benefit.title}>
                  <Icon size={34} className="text-[#D8B66A] mb-6" />
                  <h3 className="font-serif text-2xl mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-white/65 leading-7 text-sm">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-[#FAF8F2]">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <p className="text-[#A77B32] uppercase tracking-[0.25em] text-xs font-bold mb-5">
            Words from Travellers
          </p>

          <div className="flex justify-center gap-2 text-[#C49A48] mb-7">
            {[1, 2, 3, 4, 5].map((item) => (
              <Star key={item} size={19} fill="currentColor" />
            ))}
          </div>

          <h2 className="font-serif text-3xl md:text-5xl text-[#14233B] leading-tight">
            Every journey deserves a beautiful story.
          </h2>

          <p className="text-slate-500 leading-8 mt-7 max-w-2xl mx-auto">
            We look forward to sharing memorable travel experiences
            and building lasting relationships with our travellers.
          </p>

          <Link
            to="/reviews"
            className="inline-flex items-center gap-3 text-[#A77B32] font-semibold text-sm mt-8"
          >
            Explore Reviews <ArrowRight size={17} />
          </Link>

        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="relative py-24 bg-[#14233B] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-80 h-80 rounded-full border border-[#D8B66A] -top-32 -right-20" />
          <div className="absolute w-96 h-96 rounded-full border border-[#D8B66A] -bottom-60 -left-20" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <MapPin size={30} className="text-[#D8B66A] mx-auto mb-6" />

          <p className="text-[#D8B66A] uppercase tracking-[0.25em] text-xs font-bold mb-5">
            Your Next Story Begins Here
          </p>

          <h2 className="font-serif text-4xl md:text-6xl text-white leading-tight">
            The World Is Waiting.
          </h2>

          <p className="text-white/70 mt-6 leading-7">
            Find your next destination and let the journey begin.
          </p>

          <Link
            to="/destinations"
            className="inline-flex items-center gap-3 bg-[#C49A48] text-[#14233B] px-8 py-4 mt-9 font-semibold text-sm hover:bg-[#D8B66A] transition"
          >
            Start Exploring <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  )
}

export default Home
