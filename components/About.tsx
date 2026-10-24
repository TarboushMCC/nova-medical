'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Heart, Microscope, Users } from 'lucide-react'

const PILLARS = [
  { icon: Heart,       title: 'Patient-First',      desc: 'Every decision is centered on your wellbeing and comfort.' },
  { icon: Microscope,  title: 'Clinical Excellence', desc: 'Evidence-based medicine with world-class board-certified specialists.' },
  { icon: Award,       title: 'JCI Accredited',      desc: 'Meeting the highest international standards in patient safety.' },
  { icon: Users,       title: 'Holistic Care',       desc: 'Mind, body, and spirit—caring for the whole person.' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="section-pad bg-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-card-lg">
              <Image
                src="/images/about-clinic.jpg"
                alt="NOVA Medical Center corridor"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/30 to-transparent" />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-card-lg p-5 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #0891B2, #22D3EE)' }}>
                <Award size={22} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-black text-2xl text-brand-navy">25+</div>
                <div className="font-body text-xs text-gray-500 mt-0.5">Years of Excellence</div>
              </div>
            </motion.div>

            {/* Accent block */}
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl opacity-20 -z-10" style={{ background: 'linear-gradient(135deg, #0891B2, #22D3EE)' }} />
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
            className="space-y-8"
          >
            <div>
              <span className="section-label">About NOVA</span>
              <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy leading-tight mt-3">
                Where Expertise Meets{' '}
                <span className="gradient-text-teal">Compassion</span>
              </h2>
              <div className="divider mt-4" />
            </div>

            <p className="font-body text-gray-600 leading-relaxed text-lg">
              Founded in 1999, NOVA Medical Center has grown into the region's most trusted healthcare destination. We bring together over 200 board-certified specialists across every major discipline, united by a single mission: extraordinary care for every patient.
            </p>
            <p className="font-body text-gray-500 leading-relaxed">
              Our state-of-the-art facilities, JCI accreditation, and patient-first philosophy ensure that from your first consultation to your last follow-up, you receive care that is as human as it is advanced.
            </p>

            {/* Pillars grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {PILLARS.map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="bg-gray-50 hover:bg-brand-teal/5 transition-colors rounded-2xl p-4 group"
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 transition-all group-hover:shadow-teal-glow" style={{ background: 'linear-gradient(135deg, #0891B2, #22D3EE)' }}>
                    <Icon size={16} className="text-white" />
                  </div>
                  <div className="font-heading font-700 text-sm text-brand-navy">{title}</div>
                  <div className="font-body text-xs text-gray-500 mt-1 leading-relaxed">{desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
