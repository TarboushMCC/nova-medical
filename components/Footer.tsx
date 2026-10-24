'use client'
import { motion } from 'framer-motion'
import { Facebook, Twitter, Instagram, Linkedin, Youtube, ArrowRight, Phone, Mail } from 'lucide-react'

const LINKS = {
  'Services': ['Cardiology', 'Neurology', 'Orthopedics', 'Dermatology', 'Pediatrics', 'Diagnostics'],
  'Patients': ['Book Appointment', 'Patient Portal', 'Insurance & Billing', 'Medical Records', 'Second Opinion'],
  'Company':  ['About NOVA', 'Our Doctors', 'Technology', 'Careers', 'Press & Media', 'Contact'],
}

const SOCIALS = [
  { icon: Facebook,  href: '#' },
  { icon: Twitter,   href: '#' },
  { icon: Instagram, href: '#' },
  { icon: Linkedin,  href: '#' },
  { icon: Youtube,   href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-navy">
      {/* Top CTA bar */}
      <div className="border-b border-white/10" style={{ background: 'linear-gradient(135deg, rgba(8,145,178,0.15), rgba(200,169,110,0.08))' }}>
        <div className="container-max py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-heading font-black text-2xl text-white">Ready to experience world-class care?</div>
            <div className="font-body text-white/55 text-sm mt-1">Book your appointment today — new patients welcome.</div>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a href="tel:+97145550100" className="btn-outline border-white/25 text-white hover:bg-white/10 hover:text-white px-5 py-3">
              <Phone size={15} /> Call Us
            </a>
            <a href="#appointment" className="btn-gold px-6 py-3">
              Book Now <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-max py-16">
        <div className="grid lg:grid-cols-5 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2 space-y-6">
            <a href="#" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0891B2, #22D3EE)' }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 3v14M3 10h14" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <div className="font-heading font-800 text-lg text-white leading-none">NOVA</div>
                <div className="font-body text-xs text-brand-teal-light leading-none mt-0.5">Medical Center</div>
              </div>
            </a>

            <p className="font-body text-white/50 text-sm leading-relaxed">
              World-class healthcare designed around you. JCI-accredited specialists, cutting-edge technology, compassionate care — all in one place.
            </p>

            <div className="space-y-2">
              <a href="tel:+97145550100" className="flex items-center gap-2 font-body text-sm text-white/60 hover:text-white transition-colors">
                <Phone size={13} className="text-brand-teal" /> +971 4 555 0100
              </a>
              <a href="mailto:care@novamedical.ae" className="flex items-center gap-2 font-body text-sm text-white/60 hover:text-white transition-colors">
                <Mail size={13} className="text-brand-teal" /> care@novamedical.ae
              </a>
            </div>

            {/* Socials */}
            <div className="flex gap-2">
              {SOCIALS.map(({ icon: Icon, href }) => (
                <motion.a
                  key={href + Icon.name}
                  href={href}
                  whileHover={{ scale: 1.15, y: -1 }}
                  className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-brand-teal transition-colors"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <div className="font-heading font-700 text-white text-sm mb-4 tracking-wide">{heading}</div>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="font-body text-sm text-white/50 hover:text-brand-teal-light transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-max py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="font-body text-xs text-white/35">
            © 2026 NOVA Medical Center. All rights reserved.
          </div>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookie Settings', 'Accessibility'].map(l => (
              <a key={l} href="#" className="font-body text-xs text-white/35 hover:text-white/60 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
