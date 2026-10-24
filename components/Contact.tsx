'use client'
import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react'

const INFO = [
  { icon: MapPin, title: 'Address',     lines: ['NOVA Tower, Healthcare District', 'Dubai, United Arab Emirates'] },
  { icon: Phone,  title: 'Phone',       lines: ['+971 4 555 0100', '+971 4 555 0101 (Emergency)'] },
  { icon: Mail,   title: 'Email',       lines: ['care@novamedical.ae', 'appointments@novamedical.ae'] },
  { icon: Clock,  title: 'Hours',       lines: ['Mon–Sat: 7:00 AM – 10:00 PM', 'Sun: 9:00 AM – 6:00 PM | ER: 24/7'] },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" ref={ref} className="section-pad bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-label">Get In Touch</span>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy leading-tight mt-3">
            We&apos;re Here{' '}
            <span className="gradient-text-teal">For You</span>
          </h2>
          <div className="divider mx-auto mt-4" />
          <p className="font-body text-gray-500 mt-5">Reach out for appointments, second opinions, or any health concern.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {INFO.map(({ icon: Icon, title, lines }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="flex gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-brand-teal/5 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:shadow-teal-glow" style={{ background: 'linear-gradient(135deg, #0891B2, #22D3EE)' }}>
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-heading font-700 text-brand-navy text-sm mb-1">{title}</div>
                  {lines.map(l => <div key={l} className="font-body text-sm text-gray-500">{l}</div>)}
                </div>
              </motion.div>
            ))}

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden h-48 bg-gradient-to-br from-brand-navy to-brand-navy-light flex items-center justify-center">
              <div className="text-center">
                <MapPin size={28} className="text-brand-teal mx-auto mb-2" />
                <div className="font-body text-white/60 text-sm">NOVA Tower, Healthcare District, Dubai</div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {!sent ? (
              <form
                onSubmit={e => { e.preventDefault(); setSent(true) }}
                className="bg-gray-50 rounded-3xl p-8 space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <input
                    placeholder="Full Name"
                    required
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    className="col-span-2 sm:col-span-1 font-body text-sm px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-brand-teal focus:outline-none"
                  />
                  <input
                    placeholder="Email Address"
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    className="col-span-2 sm:col-span-1 font-body text-sm px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-brand-teal focus:outline-none"
                  />
                </div>
                <input
                  placeholder="Phone Number"
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  className="w-full font-body text-sm px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-brand-teal focus:outline-none"
                />
                <input
                  placeholder="Subject"
                  value={form.subject}
                  onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                  className="w-full font-body text-sm px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-brand-teal focus:outline-none"
                />
                <textarea
                  placeholder="Your message..."
                  rows={5}
                  required
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  className="w-full font-body text-sm px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-brand-teal focus:outline-none resize-none"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="btn-primary w-full justify-center py-4 text-base"
                >
                  Send Message <Send size={16} />
                </motion.button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gray-50 rounded-3xl p-12 text-center"
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-teal-glow" style={{ background: 'linear-gradient(135deg, #0891B2, #22D3EE)' }}>
                  <CheckCircle2 size={28} className="text-white" />
                </div>
                <h3 className="font-heading font-black text-xl text-brand-navy mb-2">Message Sent!</h3>
                <p className="font-body text-gray-500 text-sm">Our team will respond within 24 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }} className="btn-outline mt-6 px-6 py-2.5 text-sm">
                  Send Another
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
