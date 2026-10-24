'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, CalendarPlus } from 'lucide-react'

const DOCTORS = [
  {
    name: 'Dr. Eliana Morse',
    title: 'Chief of Cardiology',
    specialty: 'Interventional Cardiology',
    rating: 4.9,
    reviews: 312,
    experience: '18 yrs',
    image: '/images/doctor-female.jpg',
    accent: '#EF4444',
    tags: ['Heart Failure', 'Angioplasty', 'Echo'],
  },
  {
    name: 'Dr. James Harrington',
    title: 'Neurology Director',
    specialty: 'Neurology & Stroke',
    rating: 4.8,
    reviews: 247,
    experience: '22 yrs',
    image: '/images/doctor-male.jpg',
    accent: '#8B5CF6',
    tags: ['Epilepsy', 'Stroke', 'MS'],
  },
  {
    name: 'Dr. Aisha Patel',
    title: 'Lead Dermatologist',
    specialty: 'Dermatology & Aesthetics',
    rating: 4.9,
    reviews: 198,
    experience: '12 yrs',
    image: '/images/doctor-dermatologist.jpg',
    accent: '#EC4899',
    tags: ['Laser', 'Acne', 'Anti-Aging'],
  },
  {
    name: 'Dr. Marcus Chen',
    title: 'Orthopedic Surgeon',
    specialty: 'Robotic Joint Replacement',
    rating: 4.8,
    reviews: 275,
    experience: '16 yrs',
    image: '/images/doctor-orthopedic.jpg',
    accent: '#0891B2',
    tags: ['Robotics', 'Sports', 'Spine'],
  },
  {
    name: 'Dr. Sofia Alvarez',
    title: 'Head of Pediatrics',
    specialty: 'Pediatric Medicine',
    rating: 5.0,
    reviews: 341,
    experience: '15 yrs',
    image: '/images/doctor-female.jpg',
    accent: '#10B981',
    tags: ['Newborn', 'Vaccines', 'Growth'],
  },
  {
    name: 'Dr. Oliver Brooks',
    title: 'General Surgeon',
    specialty: 'Minimally Invasive Surgery',
    rating: 4.9,
    reviews: 189,
    experience: '20 yrs',
    image: '/images/doctor-male.jpg',
    accent: '#F59E0B',
    tags: ['Laparoscopic', 'Hernia', 'Appendix'],
  },
]

export default function Doctors() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="doctors" ref={ref} className="section-pad bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="section-label">Our Specialists</span>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy leading-tight mt-3">
            Meet the{' '}
            <span className="gradient-text-teal">Experts</span>
          </h2>
          <div className="divider mx-auto mt-4" />
          <p className="font-body text-gray-500 mt-5 leading-relaxed">
            Board-certified physicians with decades of combined experience, dedicated to your best outcomes.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {DOCTORS.map(({ name, title, specialty, rating, reviews, experience, image, accent, tags }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl shadow-card-md border border-gray-100 overflow-hidden group"
            >
              {/* Portrait */}
              <div className="relative h-64 overflow-hidden">
                <Image src={image} alt={name} fill className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                {/* Hover overlay */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 bg-brand-navy/70 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <a href="#appointment" className="btn-gold text-sm px-5 py-2.5">
                    <CalendarPlus size={15} /> Book Appointment
                  </a>
                </motion.div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                  <Star size={11} className="text-amber-400" fill="#F59E0B" />
                  <span className="font-body font-semibold text-xs text-gray-800">{rating}</span>
                  <span className="font-body text-xs text-gray-500">({reviews})</span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="w-10 h-1 rounded-full mb-3" style={{ background: accent }} />
                <h3 className="font-heading font-700 text-brand-navy text-lg leading-tight">{name}</h3>
                <p className="font-body text-brand-teal text-sm font-medium mt-0.5">{specialty}</p>
                <p className="font-body text-gray-400 text-xs mt-0.5">{title} · {experience} exp.</p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {tags.map(t => (
                    <span key={t} className="font-body text-xs px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="text-center mt-12"
        >
          <a href="#" className="btn-outline px-8 py-3.5">View All 200+ Specialists</a>
        </motion.div>
      </div>
    </section>
  )
}
