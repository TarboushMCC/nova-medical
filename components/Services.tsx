'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Heart, Brain, Baby, Smile, Bone, Microscope,
  Activity, Flower2, Syringe, Sparkles, Dumbbell, Stethoscope, ArrowRight
} from 'lucide-react'

const SERVICES = [
  { icon: Stethoscope, title: 'General Medicine',        cat: 'Primary Care',  desc: 'Comprehensive primary care for all ages, managing both acute and chronic conditions with evidence-based treatment.' },
  { icon: Heart,       title: 'Cardiology',              cat: 'Specialized',   desc: 'Full-spectrum cardiac care: from preventive screenings to advanced interventional procedures and heart failure management.' },
  { icon: Brain,       title: 'Neurology',               cat: 'Specialized',   desc: 'Expert diagnosis and treatment of neurological disorders, including stroke, epilepsy, and movement disorders.' },
  { icon: Baby,        title: 'Pediatrics',              cat: 'Primary Care',  desc: 'Dedicated child healthcare from newborn through adolescence, including vaccinations and developmental care.' },
  { icon: Smile,       title: 'Dentistry',               cat: 'Wellness',      desc: 'Premium dental care: cosmetic, restorative, and preventive dentistry using the latest digital techniques.' },
  { icon: Bone,        title: 'Orthopedics',             cat: 'Specialized',   desc: 'Advanced musculoskeletal care, robotic-assisted joint replacements, and sports medicine rehabilitation.' },
  { icon: Sparkles,    title: 'Dermatology',             cat: 'Wellness',      desc: 'Medical and cosmetic dermatology for skin, hair, and nail conditions, including laser treatments.' },
  { icon: Microscope,  title: 'Diagnostics & Radiology', cat: 'Specialized',   desc: 'State-of-the-art imaging: 3T MRI, PET-CT, digital X-ray, and ultra-high-resolution ultrasound.' },
  { icon: Dumbbell,    title: 'Physiotherapy',           cat: 'Wellness',      desc: 'Evidence-based rehabilitation programs for injury recovery, pain management, and performance enhancement.' },
  { icon: Flower2,     title: 'Cosmetic Treatments',     cat: 'Wellness',      desc: 'Medical-grade aesthetic procedures: injectables, laser resurfacing, and body contouring.' },
  { icon: Activity,    title: 'Wellness Programs',       cat: 'Wellness',      desc: 'Personalized preventive health programs including executive check-ups, nutrition, and stress management.' },
  { icon: Syringe,     title: 'Vaccination & Travel',    cat: 'Primary Care',  desc: 'Comprehensive immunization services and travel medicine consultations for international health protection.' },
]

const CATS = ['All', 'Primary Care', 'Specialized', 'Wellness']

const COLORS: Record<string, string> = {
  'Primary Care': 'linear-gradient(135deg, #0891B2, #22D3EE)',
  'Specialized':  'linear-gradient(135deg, #4F46E5, #818CF8)',
  'Wellness':     'linear-gradient(135deg, #C8A96E, #E8C97E)',
}

export default function Services() {
  const [active, setActive] = useState('All')
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const filtered = active === 'All' ? SERVICES : SERVICES.filter(s => s.cat === active)

  return (
    <section id="services" ref={ref} className="section-pad bg-gray-50">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="section-label">Our Services</span>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy leading-tight mt-3">
            Comprehensive Care,{' '}
            <span className="gradient-text-teal">Every Specialty</span>
          </h2>
          <div className="divider mx-auto mt-4" />
          <p className="font-body text-gray-500 mt-5 leading-relaxed">
            12 specialties under one roof, each with world-class board-certified physicians.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {CATS.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-body font-medium text-sm px-5 py-2 rounded-full transition-all duration-200 ${
                active === cat
                  ? 'bg-brand-teal text-white shadow-teal-glow'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-teal hover:text-brand-teal'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Cards grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map(({ icon: Icon, title, cat, desc }) => (
              <motion.div
                key={title}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -5, boxShadow: '0 20px 50px rgba(0,0,0,0.12)' }}
                className="bg-white rounded-2xl p-6 shadow-card-sm border border-gray-100 cursor-pointer group"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:shadow-teal-glow" style={{ background: COLORS[cat] }}>
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-heading font-700 text-base text-brand-navy mb-2 leading-tight">{title}</h3>
                <p className="font-body text-xs text-gray-500 leading-relaxed mb-4">{desc}</p>
                <div className="flex items-center gap-1 text-brand-teal text-xs font-semibold font-body group-hover:gap-2 transition-all">
                  Learn more <ArrowRight size={12} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
