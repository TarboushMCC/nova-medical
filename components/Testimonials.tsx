'use client'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star, Award, Shield } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Sarah Mitchell',
    role: 'Cardiac Patient',
    text: 'After my cardiac event, the team at NOVA responded with extraordinary speed and care. Dr. Morse walked me through every step of my recovery. I am alive today because of this team.',
    rating: 5,
    location: 'Dubai, UAE',
    initials: 'SM',
    color: '#EF4444',
  },
  {
    name: 'Rajiv Kapoor',
    role: 'Orthopedic Surgery',
    text: 'The robotic knee replacement changed my life. I was back walking without pain within three weeks. The entire NOVA team — from admission to physiotherapy — was absolutely exceptional.',
    rating: 5,
    location: 'London, UK',
    initials: 'RK',
    color: '#0891B2',
  },
  {
    name: 'Amira Hassan',
    role: 'General Check-up',
    text: 'As an executive, I need precision and efficiency. NOVA\'s annual health program gives me comprehensive results in a single day. The facility feels more like a luxury hotel than a clinic.',
    rating: 5,
    location: 'Riyadh, KSA',
    initials: 'AH',
    color: '#C8A96E',
  },
  {
    name: 'Thomas Brennan',
    role: 'Neurology Patient',
    text: 'Dr. Harrington diagnosed my condition when three other neurologists had missed it. His thoroughness and diagnostic skill are unparalleled. NOVA has the best neurologists in the region.',
    rating: 5,
    location: 'Dublin, Ireland',
    initials: 'TB',
    color: '#8B5CF6',
  },
  {
    name: 'Yuki Tanaka',
    role: 'Pediatric Parent',
    text: 'Bringing my daughter to NOVA was the best decision we made. Dr. Alvarez is incredibly warm and patient with children. My daughter actually looks forward to her check-ups now!',
    rating: 5,
    location: 'Tokyo, Japan',
    initials: 'YT',
    color: '#10B981',
  },
  {
    name: 'Claire Dupont',
    role: 'Dermatology Patient',
    text: 'Dr. Patel is an artist as much as a physician. My skin has never looked better. The combination of medical expertise and aesthetic sensibility at NOVA is genuinely world-class.',
    rating: 5,
    location: 'Paris, France',
    initials: 'CD',
    color: '#EC4899',
  },
]

const BADGES = [
  { icon: Award,  label: 'JCI Accredited' },
  { icon: Shield, label: 'ISO 9001:2015' },
  { icon: Star,   label: 'Forbes Top 10 Clinic' },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [dir, setDir]         = useState(1)
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const go = useCallback((next: number) => {
    setDir(next > current ? 1 : -1)
    setCurrent((next + TESTIMONIALS.length) % TESTIMONIALS.length)
  }, [current])

  useEffect(() => {
    const id = setInterval(() => go(current + 1), 6000)
    return () => clearInterval(id)
  }, [current, go])

  const variants = {
    enter:  (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0, filter: 'blur(4px)' }),
    center: { x: 0, opacity: 1, filter: 'blur(0px)' },
    exit:   (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0, filter: 'blur(4px)' }),
  }

  const t = TESTIMONIALS[current]

  return (
    <section id="testimonials" ref={ref} className="section-pad bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-label">Patient Stories</span>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy leading-tight mt-3">
            Voices of{' '}
            <span className="gradient-text-teal">Trust</span>
          </h2>
          <div className="divider mx-auto mt-4" />
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 shadow-card-md p-10 md:p-14 min-h-[280px]">
            <Quote size={48} className="absolute top-8 left-8 text-brand-teal/10" />

            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={current}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: 'easeInOut' }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-amber-400" fill="#F59E0B" />
                  ))}
                </div>

                <p className="font-body text-lg md:text-xl text-gray-700 leading-relaxed italic mb-8">
                  "{t.text}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-heading font-bold text-white text-sm flex-shrink-0" style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}aa)` }}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-heading font-700 text-brand-navy">{t.name}</div>
                    <div className="font-body text-sm text-gray-500">{t.role} · {t.location}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={() => go(current - 1)} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-teal hover:text-brand-teal transition-colors">
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2.5 bg-brand-teal' : 'w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300'}`}
                />
              ))}
            </div>

            <button onClick={() => go(current + 1)} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand-teal hover:text-brand-teal transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-6 mt-14"
        >
          {BADGES.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-5 py-2.5">
              <Icon size={14} className="text-brand-teal" />
              <span className="font-body font-medium text-sm text-gray-700">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
