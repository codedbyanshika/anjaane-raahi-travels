import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import Button from '../components/Button'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for contacting Anjaane Raahi!')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <main className="bg-stone-50 min-h-screen">

      <section className="bg-slate-950 text-white px-6 py-24 text-center">
        <p className="text-amber-400 uppercase tracking-[0.3em] text-xs font-bold mb-5">
          Get in Touch
        </p>

        <h1 className="text-4xl md:text-6xl font-semibold">
          Let's Plan Your <span className="text-amber-400 italic">Journey.</span>
        </h1>

        <p className="text-slate-300 max-w-xl mx-auto mt-6 leading-8">
          Have a question or a travel idea? We'd love to hear from you.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16">

        <div>
          <p className="text-amber-700 uppercase tracking-widest text-xs font-bold mb-4">
            Contact Information
          </p>

          <h2 className="text-3xl font-semibold text-slate-900 mb-8">
            We'd love to hear from you.
          </h2>

          <div className="space-y-7">

            <div className="flex gap-4 items-center">
              <Mail className="text-amber-700" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-slate-500 text-sm">hello@anjaaneraahi.com</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <Phone className="text-amber-700" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-slate-500 text-sm">Contact details coming soon</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <MapPin className="text-amber-700" />
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-slate-500 text-sm">India</p>
              </div>
            </div>

          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 md:p-10 rounded-2xl shadow-sm space-y-6"
        >
          <div>
            <label className="block text-sm font-medium mb-2">Your Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="w-full border border-stone-200 rounded-lg px-4 py-3 outline-none focus:border-amber-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full border border-stone-200 rounded-lg px-4 py-3 outline-none focus:border-amber-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Your Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Tell us about your travel plans..."
              className="w-full border border-stone-200 rounded-lg px-4 py-3 outline-none focus:border-amber-700 resize-none"
            />
          </div>

          <Button type="submit">
            Send Message <Send size={17} />
          </Button>
        </form>

      </section>
    </main>
  )
}

export default Contact