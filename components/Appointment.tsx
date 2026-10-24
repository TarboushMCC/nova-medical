'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Check, ChevronRight, ChevronLeft, CalendarDays, Clock, User, Stethoscope, CheckCircle2 } from 'lucide-react'

const SERVICES = [
  'General Medicine', 'Cardiology', 'Neurology', 'Orthopedics',
  'Dermatology', 'Pediatrics', 'Diagnostics', 'Wellness Check-up',
]
const DOCTORS = [
  { name: 'Dr. Eliana Morse',    specialty: 'Cardiology',     slots: ['9:00 AM', '11:30 AM', '3:00 PM'] },
  { name: 'Dr. James Harrington',specialty: 'Neurology',      slots: ['10:00 AM', '2:00 PM', '4:30 PM'] },
  { name: 'Dr. Marcus Chen',     specialty: 'Orthopedics',    slots: ['8:30 AM', '1:00 PM', '5:00 PM'] },
  { name: 'Dr. Aisha Patel',     specialty: 'Dermatology',    slots: ['9:30 AM', '12:00 PM', '3:30 PM'] },
]

const STEPS = [
  { label: 'Service',  icon: Stethoscope },
  { label: 'Doctor',   icon: User },
  { label: 'Schedule', icon: CalendarDays },
  { label: 'Details',  icon: Check },
]

const panel = {
  enter:  { opacity: 0, x: 30 },
  center: { opacity: 1, x: 0 },
  exit:   { opacity: 0, x: -30 },
}

export default function Appointment() {
  const [step,    setStep]    = useState(0)
  const [service, setService] = useState('')
  const [doctor,  setDoctor]  = useState('')
  const [date,    setDate]    = useState('')
  const [time,    setTime]    = useState('')
  const [form,    setForm]    = useState({ name: '', email: '', phone: '', notes: '' })
  const [done,    setDone]    = useState(false)

  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const selectedDoctor = DOCTORS.find(d => d.name === doctor)

  const submit = () => {
    setDone(true)
  }

  return (
    <section id="appointment" ref={ref} className="section-pad" style={{ background: 'linear-gradient(135deg, #0B1D3A 0%, #122040 60%, #0B2D4A 100%)' }}>
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-brand-teal-light border border-brand-teal/30 bg-brand-teal/10 rounded-full px-3 py-1 mb-4">
            Book Appointment
          </span>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-white leading-tight mt-3">
            Your Health Journey{' '}
            <span className="gradient-text-teal">Starts Here</span>
          </h2>
          <div className="divider mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          {!done ? (
            <div className="glass-card rounded-3xl p-8 md:p-10">
              {/* Step indicator */}
              <div className="flex items-center justify-between mb-10">
                {STEPS.map(({ label, icon: Icon }, i) => (
                  <div key={label} className="flex items-center">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        i < step ? 'bg-brand-teal' : i === step ? 'bg-brand-teal shadow-teal-glow' : 'bg-white/10'
                      }`}>
                        {i < step ? <Check size={16} className="text-white" /> : <Icon size={16} className="text-white" />}
                        {i === step && (
                          <motion.div
                            className="absolute w-10 h-10 rounded-xl border-2 border-brand-teal-light"
                            animate={{ scale: [1, 1.3, 1], opacity: [1, 0, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                      </div>
                      <span className={`font-body text-xs ${i <= step ? 'text-white/80' : 'text-white/30'}`}>{label}</span>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div className={`h-px w-12 md:w-20 mx-2 mb-5 transition-all duration-500 ${i < step ? 'bg-brand-teal' : 'bg-white/15'}`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step panels */}
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div key="s0" variants={panel} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <h3 className="font-heading font-700 text-white text-lg mb-5">Select a Service</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {SERVICES.map(s => (
                        <button
                          key={s}
                          onClick={() => setService(s)}
                          className={`font-body text-sm text-left p-4 rounded-2xl border transition-all duration-200 ${
                            service === s
                              ? 'border-brand-teal bg-brand-teal/20 text-white'
                              : 'border-white/15 text-white/60 hover:border-white/30 hover:text-white/80'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    <button disabled={!service} onClick={() => setStep(1)} className="btn-primary w-full justify-center mt-6 py-3.5 disabled:opacity-40 disabled:cursor-not-allowed">
                      Continue <ChevronRight size={16} />
                    </button>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div key="s1" variants={panel} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <h3 className="font-heading font-700 text-white text-lg mb-5">Choose Your Doctor</h3>
                    <div className="space-y-3">
                      {DOCTORS.map(d => (
                        <button
                          key={d.name}
                          onClick={() => setDoctor(d.name)}
                          className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200 ${
                            doctor === d.name
                              ? 'border-brand-teal bg-brand-teal/20'
                              : 'border-white/15 hover:border-white/30'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-heading font-bold text-white text-sm" style={{ background: 'linear-gradient(135deg, #0891B2, #22D3EE)' }}>
                            {d.name.split(' ')[1][0]}
                          </div>
                          <div className="text-left">
                            <div className="font-heading font-600 text-white text-sm">{d.name}</div>
                            <div className="font-body text-xs text-white/50">{d.specialty}</div>
                          </div>
                          {doctor === d.name && <Check size={16} className="ml-auto text-brand-teal-light" />}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-6">
                      <button onClick={() => setStep(0)} className="btn-outline border-white/20 text-white/70 hover:bg-white/10 hover:text-white px-5 py-3">
                        <ChevronLeft size={16} /> Back
                      </button>
                      <button disabled={!doctor} onClick={() => setStep(2)} className="btn-primary flex-1 justify-center py-3 disabled:opacity-40 disabled:cursor-not-allowed">
                        Continue <ChevronRight size={16} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="s2" variants={panel} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <h3 className="font-heading font-700 text-white text-lg mb-5">Pick a Date & Time</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="font-body text-xs text-white/50 uppercase tracking-wider mb-2 block">Date</label>
                        <input
                          type="date"
                          value={date}
                          onChange={e => setDate(e.target.value)}
                          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white font-body text-sm focus:border-brand-teal focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="font-body text-xs text-white/50 uppercase tracking-wider mb-2 block">Available Times</label>
                        <div className="grid grid-cols-3 gap-2">
                          {(selectedDoctor?.slots ?? ['9:00 AM','10:30 AM','2:00 PM']).map(slot => (
                            <button
                              key={slot}
                              onClick={() => setTime(slot)}
                              className={`font-body text-sm py-2.5 rounded-xl border transition-all ${
                                time === slot
                                  ? 'border-brand-teal bg-brand-teal/20 text-white'
                                  : 'border-white/15 text-white/60 hover:border-white/30'
                              }`}
                            >
                              <Clock size={12} className="inline mr-1 mb-0.5" />{slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-6">
                      <button onClick={() => setStep(1)} className="btn-outline border-white/20 text-white/70 hover:bg-white/10 hover:text-white px-5 py-3">
                        <ChevronLeft size={16} /> Back
                      </button>
                      <button disabled={!date || !time} onClick={() => setStep(3)} className="btn-primary flex-1 justify-center py-3 disabled:opacity-40 disabled:cursor-not-allowed">
                        Continue <ChevronRight size={16} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="s3" variants={panel} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                    <h3 className="font-heading font-700 text-white text-lg mb-5">Your Details</h3>
                    <div className="space-y-3">
                      {[
                        { key: 'name',  placeholder: 'Full Name',     type: 'text' },
                        { key: 'email', placeholder: 'Email Address',  type: 'email' },
                        { key: 'phone', placeholder: 'Phone Number',   type: 'tel' },
                      ].map(f => (
                        <input
                          key={f.key}
                          type={f.type}
                          placeholder={f.placeholder}
                          value={form[f.key as keyof typeof form]}
                          onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 font-body text-sm focus:border-brand-teal focus:outline-none"
                        />
                      ))}
                      <textarea
                        placeholder="Notes or symptoms (optional)"
                        rows={3}
                        value={form.notes}
                        onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 font-body text-sm focus:border-brand-teal focus:outline-none resize-none"
                      />
                    </div>
                    <div className="flex gap-3 mt-6">
                      <button onClick={() => setStep(2)} className="btn-outline border-white/20 text-white/70 hover:bg-white/10 hover:text-white px-5 py-3">
                        <ChevronLeft size={16} /> Back
                      </button>
                      <button
                        disabled={!form.name || !form.email || !form.phone}
                        onClick={submit}
                        className="btn-gold flex-1 justify-center py-3 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Confirm Booking <Check size={16} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            /* Success */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="glass-card rounded-3xl p-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 0.2 }}
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-teal-glow"
                style={{ background: 'linear-gradient(135deg, #0891B2, #22D3EE)' }}
              >
                <CheckCircle2 size={36} className="text-white" />
              </motion.div>
              <h3 className="font-heading font-black text-2xl text-white mb-3">Appointment Confirmed!</h3>
              <p className="font-body text-white/60 leading-relaxed mb-2">Your appointment with <strong className="text-white">{doctor}</strong> has been booked.</p>
              <p className="font-body text-brand-teal-light font-medium">{date} at {time}</p>
              <p className="font-body text-white/50 text-sm mt-4">A confirmation has been sent to {form.email}</p>
              <button onClick={() => { setDone(false); setStep(0); setService(''); setDoctor(''); setDate(''); setTime(''); setForm({ name: '', email: '', phone: '', notes: '' }) }}
                className="btn-outline border-white/25 text-white/70 hover:bg-white/10 hover:text-white mt-8 px-8 py-3">
                Book Another
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
