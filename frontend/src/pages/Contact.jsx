import React, { useState } from 'react'
import { MapPin, Mail, CheckCircle, Loader2 } from 'lucide-react'
function Contact() {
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
    <>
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
    </>
  )
}

export default Contact
