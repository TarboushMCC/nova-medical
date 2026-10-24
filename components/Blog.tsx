'use client'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Clock, User } from 'lucide-react'

const POSTS = [
  {
    title: 'The Future of Cardiac Care: How AI Is Changing Diagnosis',
    excerpt: 'Artificial intelligence is transforming how cardiologists detect and predict heart disease — often before symptoms appear. Inside NOVA\'s AI diagnostic lab.',
    image: '/images/blog-cardiology.jpg',
    category: 'Cardiology',
    author: 'Dr. Eliana Morse',
    date: 'May 18, 2026',
    readTime: '6 min read',
    accent: '#EF4444',
  },
  {
    title: 'Preventive Wellness: 8 Evidence-Based Habits That Add Decades',
    excerpt: 'Our wellness specialists break down the science of longevity — from VO2 max optimization to chronobiology and the microbiome-mind connection.',
    image: '/images/blog-wellness.jpg',
    category: 'Wellness',
    author: 'Dr. Sofia Alvarez',
    date: 'May 12, 2026',
    readTime: '8 min read',
    accent: '#10B981',
  },
  {
    title: 'Robotic Surgery: What Patients Need to Know in 2026',
    excerpt: 'Robotic-assisted procedures now account for 40% of our surgical volume. We explore what this means for recovery times, precision, and patient outcomes.',
    image: '/images/blog-orthopedics.jpg',
    category: 'Surgery',
    author: 'Dr. Marcus Chen',
    date: 'May 5, 2026',
    readTime: '5 min read',
    accent: '#0891B2',
  },
]

export default function Blog() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="blog" ref={ref} className="section-pad bg-gray-50">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
        >
          <div>
            <span className="section-label">Health Insights</span>
            <h2 className="font-heading font-black text-4xl md:text-5xl text-brand-navy leading-tight mt-3">
              Knowledge is{' '}
              <span className="gradient-text-teal">Medicine</span>
            </h2>
            <div className="divider mt-4" />
          </div>
          <a href="#" className="btn-outline px-6 py-3 self-start md:self-end whitespace-nowrap">
            View All Articles <ArrowRight size={14} />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {POSTS.map(({ title, excerpt, image, category, author, date, readTime, accent }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-3xl overflow-hidden shadow-card-sm border border-gray-100 group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span
                  className="absolute top-4 left-4 font-body font-semibold text-xs text-white px-3 py-1 rounded-full"
                  style={{ background: accent }}
                >
                  {category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading font-700 text-brand-navy text-lg leading-snug mb-3 group-hover:text-brand-teal transition-colors line-clamp-2">
                  {title}
                </h3>
                <p className="font-body text-gray-500 text-sm leading-relaxed mb-5 line-clamp-2">
                  {excerpt}
                </p>

                <div className="flex items-center justify-between text-xs text-gray-400 font-body border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-1.5">
                    <User size={11} />
                    <span>{author}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>{date}</span>
                    <span className="flex items-center gap-1">
                      <Clock size={10} /> {readTime}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
