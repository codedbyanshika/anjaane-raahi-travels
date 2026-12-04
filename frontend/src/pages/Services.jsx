
import { Link } from 'react-router-dom'
import {
  Landmark,
  Palmtree,
  Users,
  Map,
  Mountain,
  BriefcaseBusiness,
  ArrowRight,
} from 'lucide-react'

const services = [
  {
    icon: Landmark,
    title: 'Pilgrimage Tours',
    description:
      'Explore India’s sacred destinations with thoughtfully planned spiritual journeys.',
  },
  {
    icon: Palmtree,
    title: 'Holiday Packages',
    description:
      'Discover beautiful destinations and enjoy memorable holidays across India.',
  },
  {
    icon: Users,
    title: 'Family Trips',
    description:
      'Create special family memories with comfortable and well-planned trips.',
  },
  {
    icon: Map,
    title: 'Customized Travel',
    description:
      'Travel your way with itineraries designed around your interests and preferences.',
  },
  {
    icon: Mountain,
    title: 'Group Tours',
    description:
      'Experience new places together through organised group travel experiences.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Corporate Travel',
    description:
      'Simplify business travel with organised transport and travel arrangements.',
  },
]

function Services() {
  return (
    <main className="bg-[#FAF8F2] min-h-screen">
      <section className="bg-[#14233B] text-white px-6 py-24 text-center">
        <p className="text-[#D8B66A] uppercase tracking-[0.3em] text-xs font-semibold mb-5">
          What We Offer
        </p>

        <h1 className="font-serif text-4xl md:text-6xl mb-6">
          Journeys Made Meaningful
        </h1>

        <p className="text-stone-300 max-w-2xl mx-auto leading-8">
          From spiritual escapes to memorable holidays, we help you
          discover journeys worth remembering.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-[#B58A3A] uppercase tracking-widest text-xs font-semibold mb-3">
            Our Travel Services
          </p>

          <h2 className="font-serif text-3xl md:text-4xl text-[#14233B]">
            Find the Journey That Inspires You
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <article
                key={index}
                className="bg-white p-8 rounded-2xl border border-[#EAE3D5] hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-[#F5EBD5] flex items-center justify-center mb-6">
                  <Icon size={27} className="text-[#A77B2D]" />
                </div>

                <h3 className="text-xl font-serif font-semibold text-[#14233B] mb-4">
                  {service.title}
                </h3>

                <p className="text-slate-500 text-sm leading-7 mb-6">
                  {service.description}
                </p>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-[#A77B2D] font-semibold text-sm hover:gap-4 transition-all"
                >
                  Enquire Now <ArrowRight size={16} />
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-[#F0E8D8] px-6 py-16 text-center">
        <h2 className="font-serif text-3xl text-[#14233B] mb-5">
          Your Next Journey Begins Here
        </h2>

        <p className="text-slate-600 max-w-xl mx-auto mb-8 leading-7">
          Tell us what you have in mind. We will help you plan a
          journey that feels right for you.
        </p>

        <Link
          to="/contact"
          className="inline-flex items-center gap-3 bg-[#C49A48] text-[#14233B] px-8 py-4 rounded-full font-semibold hover:bg-[#D8B66A] transition"
        >
          Plan Your Journey <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  )
}

export default Services
