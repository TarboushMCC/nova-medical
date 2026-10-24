'use client'
import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Shield, Clock, Star, ChevronDown } from 'lucide-react'

const STATS = [
  { value: '50K+',  label: 'Patients Served' },
  { value: '200+',  label: 'Specialists' },
  { value: '25+',   label: 'Years of Excellence' },
  { value: '99%',   label: 'Satisfaction Rate' },
]

const words = ['Healthcare', 'Designed', 'Around', 'You']

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y       = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const wordVariant = {
    hidden:  { opacity: 0, y: 24, filter: 'blur(8px)' },
    visible: (i: number) => ({
      opacity: 1, y: 0, filter: 'blur(0px)',
      transition: { delay: 0.3 + i * 0.12, duration: 0.65, ease: 'easeOut' },
    }),
  }

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex flex-col overflow-hidden bg-brand-navy">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="NOVA Medical Center"
          fill
          priority
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(11,29,58,0.92) 0%, rgba(18,32,64,0.88) 50%, rgba(11,45,74,0.85) 100%)' }} />
      </div>

      {/* Ambient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb-1 absolute w-[600px] h-[600px] rounded-full opacity-20 -top-32 -left-32" style={{ background: 'radial-gradient(circle, #0891B2 0%, transparent 70%)' }} />
        <div className="orb-2 absolute w-[500px] h-[500px] rounded-full opacity-15 top-1/2 -right-24" style={{ background: 'radial-gradient(circle, #22D3EE 0%, transparent 70%)' }} />
        <div className="orb-3 absolute w-[400px] h-[400px] rounded-full opacity-10 bottom-0 left-1/3" style={{ background: 'radial-gradient(circle, #C8A96E 0%, transparent 70%)' }} />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <motion.div style={{ y, opacity }} className="relative z-10 flex-1 flex items-center">
        <div className="container-max w-full py-28 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left content */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-brand-teal-light border border-brand-teal/30 bg-brand-teal/10 rounded-full px-4 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-teal-light animate-pulse-slow" />
                  Now Accepting New Patients
                </span>
              </motion.div>

              <h1 className="font-heading font-black text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-white">
                {words.map((word, i) => (
                  <motion.span
                    key={word}
                    custom={i}
                    variants={wordVariant}
                    initial="hidden"
                    animate="visible"
                    className={`inline-block mr-[0.25em] ${word === 'Around' ? 'gradient-text-teal' : ''}`}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="font-body text-lg text-white/70 leading-relaxed max-w-lg"
              >
                World-class specialists, cutting-edge diagnostics, and compassionate care — all under one roof. Your health journey, elevated.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <a href="#appointment" className="btn-primary text-base px-8 py-4">
                  Book Appointment <ArrowRight size={18} />
                </a>
                <a href="#about" className="btn-outline text-base px-8 py-4 border-white/30 text-white hover:bg-white/10 hover:text-white">
                  Explore Services
                </a>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="flex flex-wrap gap-5"
              >
                {[
                  { icon: Shield, text: 'JCI Accredited' },
                  { icon: Star,   text: 'Forbes Top 10' },
                  { icon: Clock,  text: '24/7 Emergency' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-white/60 text-sm font-body">
                    <Icon size={14} className="text-brand-teal-light" />
                    {text}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right — floating dashboard card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
              className="relative hidden lg:flex justify-end"
            >
              <div className="glass-card rounded-3xl p-7 w-[340px]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse-slow" />
                  <span className="font-body text-sm font-medium text-white/80">Live Patient Dashboard</span>
                </div>

                {[
                  { label: 'Cardiology', pct: 82, color: '#0891B2' },
                  { label: 'Orthopedics', pct: 67, color: '#22D3EE' },
                  { label: 'Neurology', pct: 54, color: '#C8A96E' },
                ].map(({ label, pct, color }, i) => (
                  <div key={label} className="mb-4">
                    <div className="flex justify-between text-xs text-white/60 font-body mb-1.5">
                      <span>{label}</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ delay: 1.2 + i * 0.15, duration: 1.2, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ background: color }}
                      />
                    </div>
                  </div>
                ))}

                <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                  <div className="glass-card rounded-xl p-3 text-center">
                    <div className="font-heading font-bold text-xl text-white">142</div>
                    <div className="font-body text-xs text-white/50 mt-0.5">Patients Today</div>
                  </div>
                  <div className="glass-card rounded-xl p-3 text-center">
                    <div className="font-heading font-bold text-xl gradient-text-teal">2:30 PM</div>
                    <div className="font-body text-xs text-white/50 mt-0.5">Next Available</div>
                  </div>
                </div>
              </div>

              {/* Floating mini-card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-3.5 flex items-center gap-3 w-52"
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #C8A96E, #E8C97E)' }}>
                  <Star size={16} className="text-white" fill="white" />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm text-white">4.9 / 5.0</div>
                  <div className="font-body text-xs text-white/50">Patient Rating</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.7 }}
            className="mt-20 glass-card rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-heading font-black text-3xl gradient-text-teal">{value}</div>
                <div className="font-body text-xs text-white/55 mt-1 uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="relative z-10 flex flex-col items-center pb-8 gap-1"
      >
        <span className="font-body text-xs text-white/40 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={16} className="text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  )
}
