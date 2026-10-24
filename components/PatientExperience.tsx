'use client'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ClipboardList, UserCheck, FlaskConical, HeartPulse, CheckCircle2 } from 'lucide-react'

const STEPS = [
  { icon: ClipboardList, step: '01', title: 'Book Online',        desc: 'Schedule in seconds via our 24/7 online portal or by phone with a care coordinator.' },
  { icon: UserCheck,     step: '02', title: 'Pre-Visit Intake',   desc: 'Complete your health history digitally — no paperwork on arrival.' },
  { icon: HeartPulse,    step: '03', title: 'Expert Consultation',desc: 'Meet your specialist in a private, premium consultation suite.' },
  { icon: FlaskConical,  step: '04', title: 'Diagnostics',        desc: 'Same-day results from our on-site laboratory and imaging center.' },
  { icon: CheckCircle2,  step: '05', title: 'Care Plan & Follow-Up',desc: 'A personalized treatment roadmap with ongoing digital health support.' },
]

export default function PatientExperience() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" ref={ref} className="section-pad bg-gray-50">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label">Patient Journey</span>
            <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy leading-tight mt-3">
              Care as it{' '}
              <span className="gradient-text-gold">Should Be</span>
            </h2>
            <div className="w-12 h-0.5 rounded-full mt-4 mb-6" style={{ background: 'linear-gradient(90deg, #C8A96E, #E8C97E)' }} />
            <p className="font-body text-gray-500 leading-relaxed mb-8">
              From your very first click to your final follow-up, every touchpoint is designed to be effortless, dignified, and reassuring.
            </p>

            {/* Steps */}
            <div className="space-y-5">
              {STEPS.map(({ icon: Icon, step, title, desc }, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-heading font-bold text-sm transition-all group-hover:shadow-teal-glow" style={{ background: 'linear-gradient(135deg, #0891B2, #22D3EE)' }}>
                      <Icon size={16} />
                    </div>
                    {i < STEPS.length - 1 && (
                      <div className="w-px flex-1 mt-1 bg-gradient-to-b from-brand-teal/40 to-transparent min-h-[20px]" />
                    )}
                  </div>
                  <div className="pb-5">
                    <div className="flex items-center gap-2">
                      <span className="font-body text-xs font-bold text-brand-teal uppercase tracking-widest">{step}</span>
                      <h3 className="font-heading font-700 text-brand-navy text-base">{title}</h3>
                    </div>
                    <p className="font-body text-sm text-gray-500 mt-1 leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-card-lg">
              <Image
                src="/images/patient-lounge.jpg"
                alt="NOVA Patient Lounge"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/20 to-transparent" />
            </div>

            {/* Floating stat */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card-lg p-5"
            >
              <div className="font-heading font-black text-3xl gradient-text-gold">99%</div>
              <div className="font-body text-xs text-gray-500 mt-0.5">Patient Satisfaction</div>
              <div className="flex gap-0.5 mt-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-3 h-3 rounded-full" style={{ background: i < 4 ? '#C8A96E' : '#E5E7EB' }} />
                ))}
              </div>
            </motion.div>

            <div className="absolute -top-4 -right-4 w-28 h-28 rounded-2xl opacity-15 -z-10" style={{ background: 'linear-gradient(135deg, #C8A96E, #E8C97E)' }} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
