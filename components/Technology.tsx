'use client'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Cpu, Activity, Shield, Zap } from 'lucide-react'

const TECHS = [
  {
    icon: Cpu,
    title: 'AI-Powered Diagnostics',
    subtitle: 'Precision at Machine Speed',
    desc: 'Our AI diagnostic engine analyzes imaging data with 98.7% accuracy, flagging anomalies up to 40% faster than conventional methods.',
    metrics: [
      { label: 'Diagnostic Accuracy', pct: 98 },
      { label: 'Speed Improvement',   pct: 87 },
      { label: 'False Positive Rate', pct: 4 },
    ],
    accent: '#22D3EE',
  },
  {
    icon: Activity,
    title: '3 Tesla MRI Suite',
    subtitle: 'Unparalleled Imaging Clarity',
    desc: 'The highest-field MRI available for clinical use, delivering extraordinary soft-tissue contrast and reducing scan times by 30%.',
    metrics: [
      { label: 'Image Resolution',   pct: 95 },
      { label: 'Scan Time Savings',  pct: 72 },
      { label: 'Patient Comfort',    pct: 91 },
    ],
    accent: '#0891B2',
  },
  {
    icon: Zap,
    title: 'Robotic Surgery',
    subtitle: 'Precision Beyond Human Hands',
    desc: 'Da Vinci robotic systems enable sub-millimeter precision, delivering 60% less blood loss and 50% faster recovery versus open surgery.',
    metrics: [
      { label: 'Precision Index',  pct: 99 },
      { label: 'Recovery Speed',   pct: 82 },
      { label: 'Complication Rate',pct: 6 },
    ],
    accent: '#C8A96E',
  },
]

function AnimatedBar({ pct, color, delay }: { pct: number; color: string; delay: number }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <div ref={ref} className="h-1.5 rounded-full bg-white/10 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${pct}%` } : {}}
        transition={{ delay, duration: 1.2, ease: 'easeOut' }}
        className="h-full rounded-full"
        style={{ background: color }}
      />
    </div>
  )
}

export default function Technology() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="technology" ref={ref} className="section-pad bg-brand-navy relative overflow-hidden">
      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")', backgroundSize: '200px' }} />

      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-96 h-96 rounded-full -top-20 -right-20 opacity-10" style={{ background: 'radial-gradient(circle, #0891B2, transparent)' }} />
        <div className="absolute w-80 h-80 rounded-full bottom-0 left-1/4 opacity-10" style={{ background: 'radial-gradient(circle, #C8A96E, transparent)' }} />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-brand-teal-light border border-brand-teal/30 bg-brand-teal/10 rounded-full px-3 py-1 mb-4">
            <Shield size={11} /> Advanced Technology
          </span>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-white leading-tight mt-3">
            Powered by{' '}
            <span className="gradient-text-teal">Tomorrow's</span> Medicine
          </h2>
          <div className="divider mx-auto mt-4" />
          <p className="font-body text-white/55 mt-5 leading-relaxed">
            We invest in the most advanced medical technologies to give every patient a measurable advantage.
          </p>
        </motion.div>

        {/* MRI image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden mb-14 aspect-video max-h-72"
        >
          <Image src="/images/technology-mri.jpg" alt="3T MRI Suite" fill className="object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/50 to-transparent" />
          <div className="absolute left-8 bottom-8">
            <div className="font-heading font-black text-3xl text-white">3T MRI Suite</div>
            <div className="font-body text-brand-teal-light text-sm mt-1">Highest-field clinical imaging available</div>
          </div>
        </motion.div>

        {/* Tech cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {TECHS.map(({ icon: Icon, title, subtitle, desc, metrics, accent }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-3xl p-6 group"
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all group-hover:scale-110" style={{ background: `${accent}20`, border: `1px solid ${accent}40` }}>
                <Icon size={22} style={{ color: accent }} />
              </div>
              <h3 className="font-heading font-700 text-lg text-white leading-tight">{title}</h3>
              <p className="font-body text-xs font-medium mt-0.5" style={{ color: accent }}>{subtitle}</p>
              <p className="font-body text-white/55 text-sm leading-relaxed mt-3 mb-6">{desc}</p>

              <div className="space-y-3">
                {metrics.map(({ label, pct }, j) => (
                  <div key={label}>
                    <div className="flex justify-between text-xs text-white/50 font-body mb-1">
                      <span>{label}</span>
                      <span style={{ color: accent }}>{pct}%</span>
                    </div>
                    <AnimatedBar pct={pct} color={accent} delay={0.6 + i * 0.12 + j * 0.1} />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {['Real-Time Monitoring', 'HIPAA Compliant', 'Predictive Analytics', 'Cloud Integration', 'AI-Assisted Pathology'].map(chip => (
            <span key={chip} className="glass-card font-body text-sm text-white/70 px-4 py-2 rounded-full border border-white/10">
              {chip}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
