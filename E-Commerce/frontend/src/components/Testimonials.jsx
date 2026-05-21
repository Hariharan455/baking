import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Home Baker → Professional Pâtissière',
    city: 'Mumbai',
    rating: 5,
    text: "Soulful Baking transformed my life. Chef Aditi's Chocolate Opera course was unlike anything I'd seen — cinematic, detailed, and utterly inspiring. I now run my own patisserie in Bandra.",
    course: 'Dark Chocolate Opera Cake',
    initial: 'P',
    color: '#D4AF37',
  },
  {
    id: 2,
    name: 'Arjun Mehta',
    role: 'Food Blogger & Amateur Baker',
    city: 'Bengaluru',
    rating: 5,
    text: "The French Croissant masterclass was a revelation. Every technique explained with such precision and elegance. My croissants are now featured in Bengaluru's top cafes.",
    course: 'French Croissant Mastery',
    initial: 'A',
    color: '#E5C76B',
  },
  {
    id: 3,
    name: 'Kavya Reddy',
    role: 'Pastry Chef, Five-Star Hotel',
    city: 'Hyderabad',
    rating: 5,
    text: "I've attended workshops in Paris and London — Chef Aditi's courses match that caliber entirely. The attention to detail, the cinematic presentation, it's truly luxury education.",
    course: 'Macaron Couture',
    initial: 'K',
    color: '#F3E4B5',
  },
  {
    id: 4,
    name: 'Rohan Kumar',
    role: 'Corporate Professional → Bakery Owner',
    city: 'Delhi',
    rating: 5,
    text: 'I quit my IT job after completing the Sourdough and Patisserie courses. Best decision of my life. The platform is beautifully designed and the community is incredibly supportive.',
    course: 'Artisan Sourdough Bread',
    initial: 'R',
    color: '#D4AF37',
  },
  {
    id: 5,
    name: 'Ananya Tiwari',
    role: 'Wedding Cake Designer',
    city: 'Pune',
    rating: 5,
    text: 'The Wedding Cake Design course gave me the confidence and techniques to launch my own business. Within 3 months of completing the course, I had 12 wedding bookings.',
    course: 'Wedding Cake Design',
    initial: 'A',
    color: '#E5C76B',
  },
]

const StarRating = ({ rating }) => (
  <div className="flex gap-1">
    {Array.from({ length: rating }).map((_, i) => (
      <span key={i} className="text-[var(--gold)] text-sm">★</span>
    ))}
  </div>
)

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const navigate = (dir) => {
    setDirection(dir)
    if (dir === 1) setCurrent(p => (p + 1) % testimonials.length)
    else setCurrent(p => (p - 1 + testimonials.length) % testimonials.length)
  }

  const t = testimonials[current]

  return (
    <section id="testimonials" className="py-28 bg-[var(--charcoal)] relative overflow-hidden">
      {/* Radial bg glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 70%)'
        }}
      />

      {/* Large decorative quote */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 pointer-events-none select-none">
        <span className="font-display text-[20rem] text-[rgba(212,175,55,0.03)] leading-none">"</span>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="deco-line" />
            <span className="section-label">Student Stories</span>
            <div className="deco-line" />
          </div>
          <h2 className="font-display text-4xl lg:text-6xl text-[var(--ivory)] leading-tight">
            Voices of
            <br />
            <span className="gold-gradient-text italic">Transformation</span>
          </h2>
        </motion.div>

        {/* Main Testimonial Card */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 60 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="testimonial-card p-10 lg:p-14"
            >
              {/* Gold quote icon */}
              <div className="mb-8">
                <div className="w-12 h-12 border border-[rgba(212,175,55,0.3)] flex items-center justify-center">
                  <Quote size={20} className="text-[var(--gold)]" />
                </div>
              </div>

              {/* Testimonial text */}
              <blockquote className="font-cormorant text-2xl lg:text-3xl text-[var(--ivory)] leading-relaxed italic mb-10 font-light">
                "{t.text}"
              </blockquote>

              {/* Divider */}
              <div className="w-16 h-px bg-gradient-to-r from-[var(--gold)] to-transparent mb-8" />

              {/* Author */}
              <div className="flex items-center justify-between flex-wrap gap-6">
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div
                    className="w-14 h-14 rounded-full border border-[rgba(212,175,55,0.3)] flex items-center justify-center font-display text-xl font-bold"
                    style={{ background: `radial-gradient(circle at 35% 35%, ${t.color}44, ${t.color}11)`, color: t.color }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-display text-lg text-[var(--ivory)]">{t.name}</p>
                    <p className="font-manrope text-xs text-[rgba(248,243,234,0.5)]">{t.role}</p>
                    <p className="font-manrope text-xs text-[var(--gold)] mt-0.5">{t.city}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <StarRating rating={t.rating} />
                  <span className="badge-gold">{t.course}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => navigate(-1)}
              className="w-12 h-12 rounded-full border border-[rgba(212,175,55,0.2)] flex items-center justify-center hover:border-[var(--gold)] hover:bg-[rgba(212,175,55,0.05)] transition-all"
            >
              <ChevronLeft size={18} className="text-[var(--gold)]" />
            </button>

            {/* Dots */}
            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-8 h-2 bg-[var(--gold)]'
                      : 'w-2 h-2 bg-[rgba(212,175,55,0.3)]'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => navigate(1)}
              className="w-12 h-12 rounded-full border border-[rgba(212,175,55,0.2)] flex items-center justify-center hover:border-[var(--gold)] hover:bg-[rgba(212,175,55,0.05)] transition-all"
            >
              <ChevronRight size={18} className="text-[var(--gold)]" />
            </button>
          </div>
        </div>

        {/* Bottom stats bar */}
        <motion.div
          className="grid grid-cols-3 gap-4 mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {[
            ['4.9/5.0', 'Average Rating'],
            ['2,400+', 'Happy Students'],
            ['98%', 'Recommend Us'],
          ].map(([num, label]) => (
            <div key={label} className="glass-gold rounded-sm p-6 text-center">
              <p className="font-display text-2xl text-[var(--gold)] font-bold">{num}</p>
              <p className="font-manrope text-xs text-[rgba(248,243,234,0.5)] uppercase tracking-widest mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Top/Bottom dividers */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0,60 C480,0 960,60 1440,0 L1440,0 L0,0 Z" fill="#050505" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16">
          <path d="M0,0 C480,80 960,0 1440,80 L1440,80 L0,80 Z" fill="#050505" />
        </svg>
      </div>
    </section>
  )
}
