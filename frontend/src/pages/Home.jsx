import { useState } from 'react'
import {
  Home as HomeIcon,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  ArrowRight,
  Loader2,
} from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'
import { heroSlides } from '../constants/data'

export default function Home() {
  const [contact, setContact] = useState({ name: '', email: '', msg: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const submitContact = e => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSent(true)
      setContact({ name: '', email: '', msg: '' })
      setTimeout(() => setSent(false), 2500)
    }, 900)
  }

  return (
    <main className="bg-gray-950 text-white font-inter min-h-screen">
      {/* ================= HERO SLIDER ================= */}
      <section className="relative shadow-2xl">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          loop
          autoplay={{ delay: 4500 }}
          pagination={{ clickable: true }}
          className="h-[100vh] min-h-[100vh]"
        >
          {heroSlides.map(s => (
            <SwiperSlide key={s.id}>
              <div className="relative h-full">
                {/* BG IMAGE */}
                <img
                  src={s.image}
                  className="absolute inset-0 w-full h-full object-cover brightness-[0.35] scale-[1.03]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                {/* CONTENT */}
                <div className="relative z-10 flex items-center h-full container mx-auto px-6">
                  <div
                    className={`max-w-3xl animate-fadeInUp ${
                      s.align === 'center' ? 'mx-auto text-center' : ''
                    }`}
                  >
                    <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-xl leading-tight">
                      {s.title}
                    </h1>

                    <p className="mt-5 text-gray-200 text-lg max-w-2xl mx-auto md:mx-0">
                      {s.subtitle}
                    </p>

                    <button className="mt-8 bg-indigo-600 px-7 py-3 rounded-xl font-semibold shadow-lg hover:bg-indigo-700 hover:scale-[1.03] transition flex items-center gap-2">
                      {s.btn}
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section className="container mx-auto px-6 max-w-5xl py-28">
        <div className="bg-gray-900 border border-gray-800 rounded-3xl shadow-xl p-10 lg:p-14">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* INFO BLOCK */}
            <div className="space-y-6">
              <h2 className="text-4xl font-extrabold leading-tight">
                Need Help or Want to Partner?
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed">
                Whether you're looking for custom stays, business bookings, or
                integration support — we’re available 24/7.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-indigo-400 hover:translate-x-1 transition">
                  <Mail size={20} /> aflahpp777@gmail.com
                </div>

                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin size={20} /> Kannur, Kerala, India
                </div>
              </div>
            </div>

            {/* CONTACT FORM */}
            <form
              onSubmit={submitContact}
              className="bg-gray-800 border border-gray-700 rounded-xl p-6 lg:p-8 flex flex-col gap-5 shadow-lg"
            >
              <input
                required
                placeholder="Your Name"
                value={contact.name}
                onChange={e => setContact({ ...contact, name: e.target.value })}
                className="bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg text-white placeholder-gray-500 focus:border-indigo-500 transition"
              />

              <input
                required
                type="email"
                placeholder="Email Address"
                value={contact.email}
                onChange={e =>
                  setContact({ ...contact, email: e.target.value })
                }
                className="bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg text-white placeholder-gray-500 focus:border-indigo-500 transition"
              />

              <textarea
                required
                placeholder="Message"
                value={contact.msg}
                onChange={e => setContact({ ...contact, msg: e.target.value })}
                className="bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg text-white placeholder-gray-500 h-32 focus:border-indigo-500 transition"
              />

              <button
                type="submit"
                className="bg-indigo-600 py-3 rounded-lg font-bold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
              >
                {sending ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>

              {sent && (
                <p className="text-green-400 flex items-center gap-2 font-medium animate-fadeIn">
                  <CheckCircle size={18} />
                  Message sent successfully!
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
