import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Users, Star, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const courses = [
  {
    id: 1,
    title: 'Dark Chocolate Opera Cake',
    category: 'Patisserie',
    level: 'Advanced',
    duration: '12 Hours',
    students: 847,
    rating: 4.9,
    price: '₹4,999',
    originalPrice: '₹8,999',
    tag: 'Bestseller',
    description: 'Master the iconic French Opera cake with dark chocolate ganache and espresso buttercream in this cinematic masterclass.',
    colorFrom: '#2d1810',
    colorTo: '#1a0d08',
    accent: '#D4AF37',
    svgFill: '#8B4513',
  },
  {
    id: 2,
    title: 'French Croissant Mastery',
    category: 'Viennoiserie',
    level: 'Intermediate',
    duration: '8 Hours',
    students: 1240,
    rating: 4.8,
    price: '₹3,499',
    originalPrice: '₹6,999',
    tag: 'Most Popular',
    description: 'Create perfectly laminated, golden croissants with buttery layers and a shatteringly crisp crust.',
    colorFrom: '#1a1208',
    colorTo: '#0d0a04',
    accent: '#E5C76B',
    svgFill: '#C4971F',
  },
  {
    id: 3,
    title: 'Sourdough Artisan Bread',
    category: 'Artisan Bread',
    level: 'Beginner',
    duration: '6 Hours',
    students: 2100,
    rating: 4.9,
    price: '₹2,999',
    originalPrice: '₹5,999',
    tag: 'New',
    description: 'From starter cultivation to scoring techniques — build your sourdough journey from the ground up.',
    colorFrom: '#1a1208',
    colorTo: '#100d06',
    accent: '#F3E4B5',
    svgFill: '#A07820',
  },
  {
    id: 4,
    title: 'Macaron Couture',
    category: 'French Confections',
    level: 'Advanced',
    duration: '10 Hours',
    students: 620,
    rating: 5.0,
    price: '₹5,499',
    originalPrice: '₹9,999',
    tag: 'Premium',
    description: 'Perfect the French macaron — from macaronage technique to exotic ganache fillings with editorial presentation.',
    colorFrom: '#1a0a14',
    colorTo: '#0d0608',
    accent: '#D4AF37',
    svgFill: '#8B6914',
  },
  {
    id: 5,
    title: 'Tarte Tatin & French Pastry',
    category: 'Classic French',
    level: 'Intermediate',
    duration: '9 Hours',
    students: 934,
    rating: 4.8,
    price: '₹3,999',
    originalPrice: '₹7,499',
    tag: 'Trending',
    description: 'Explore the elegance of French pastry from caramelized apple tarte tatin to silky crème brûlée.',
    colorFrom: '#1a1208',
    colorTo: '#100c06',
    accent: '#E5C76B',
    svgFill: '#C4891C',
  },
  {
    id: 6,
    title: 'Wedding Cake Design',
    category: 'Sugar Art',
    level: 'Expert',
    duration: '16 Hours',
    students: 310,
    rating: 4.9,
    price: '₹7,999',
    originalPrice: '₹14,999',
    tag: 'Exclusive',
    description: 'Create breathtaking tiered wedding cakes with hand-sculpted sugar flowers, fondant artistry and luxury finishes.',
    colorFrom: '#141218',
    colorTo: '#0a080e',
    accent: '#D4AF37',
    svgFill: '#7A5C10',
  },
]

// Cinematic course illustration (SVG)
const CourseIllustration = ({ svgFill, accent }) => (
  <svg viewBox="0 0 400 260" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id={`courseGrad-${svgFill}`} cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor={svgFill} stopOpacity="0.9" />
        <stop offset="100%" stopColor="#050505" stopOpacity="0.8" />
      </radialGradient>
      <radialGradient id={`accentGrad-${accent}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={accent} stopOpacity="0.4" />
        <stop offset="100%" stopColor={accent} stopOpacity="0" />
      </radialGradient>
      <filter id="blur-sm">
        <feGaussianBlur stdDeviation="4" />
      </filter>
    </defs>
    
    <rect width="400" height="260" fill={`url(#courseGrad-${svgFill})`} />
    <ellipse cx="200" cy="130" rx="120" ry="90" fill={`url(#accentGrad-${accent})`} filter="url(#blur-sm)" />
    
    {/* Plate */}
    <ellipse cx="200" cy="200" rx="120" ry="14" fill={accent} opacity="0.2" />
    
    {/* Cake body */}
    <path d="M110 170 Q110 145 200 145 Q290 145 290 170 L285 200 Q285 215 200 215 Q115 215 115 200 Z" fill={svgFill} opacity="0.8" />
    <ellipse cx="200" cy="145" rx="90" ry="12" fill={svgFill} opacity="0.6" />
    
    {/* Top decoration */}
    <ellipse cx="200" cy="145" rx="75" ry="9" fill={accent} opacity="0.25" />
    
    {/* Drips */}
    {[140, 165, 200, 235, 260].map((x, i) => (
      <path key={i} d={`M${x} 145 Q${x-2} 158 ${x+1} 163 Q${x+3} 152 ${x+5} 145`} fill={svgFill} opacity="0.7" />
    ))}
    
    {/* Gold leaf accent */}
    <path d="M185 138 Q192 128 200 135 Q195 145 185 138Z" fill={accent} opacity="0.6" />
    <path d="M215 140 Q222 130 230 137 Q225 147 215 140Z" fill={accent} opacity="0.5" />
    
    {/* Sparkle particles */}
    {[[100,80],[300,60],[340,150],[70,160],[320,190],[150,50],[260,200]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="2" fill={accent} opacity="0.4" />
    ))}
  </svg>
)

function CourseCard({ course, index }) {
  return (
    <motion.div
      className="course-card group flex-shrink-0 w-80 lg:w-96"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Image Area */}
      <div className="relative h-52 overflow-hidden">
        <div style={{ background: `linear-gradient(135deg, ${course.colorFrom} 0%, ${course.colorTo} 100%)` }} className="absolute inset-0" />
        <CourseIllustration svgFill={course.svgFill} accent={course.accent} />
        <div className="img-overlay" />
        
        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span className="badge-gold">{course.tag}</span>
        </div>

        {/* Category */}
        <div className="absolute top-4 right-4">
          <span className="font-manrope text-[0.65rem] text-[rgba(248,243,234,0.6)] uppercase tracking-widest">{course.category}</span>
        </div>

        {/* Hover shine */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: 'linear-gradient(135deg, transparent 30%, rgba(212,175,55,0.08) 50%, transparent 70%)' }}
        />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="font-manrope text-[0.65rem] text-[var(--gold)] uppercase tracking-widest">{course.level}</span>
            <div className="flex items-center gap-1">
              <Star size={11} className="text-[var(--gold)]" fill="currentColor" />
              <span className="font-manrope text-xs text-[rgba(248,243,234,0.7)]">{course.rating}</span>
            </div>
          </div>
          <h3 className="font-display text-xl text-[var(--ivory)] group-hover:text-[var(--gold)] transition-colors duration-300 leading-tight">
            {course.title}
          </h3>
          <p className="font-manrope text-xs text-[rgba(248,243,234,0.5)] mt-2 leading-relaxed line-clamp-2">
            {course.description}
          </p>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5 text-[rgba(248,243,234,0.5)]">
            <Clock size={12} />
            <span className="font-manrope text-xs">{course.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[rgba(248,243,234,0.5)]">
            <Users size={12} />
            <span className="font-manrope text-xs">{course.students.toLocaleString()}</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-2 border-t border-[rgba(212,175,55,0.1)]">
          <div>
            <span className="font-display text-xl text-[var(--gold)] font-bold">{course.price}</span>
            <span className="font-manrope text-xs text-[rgba(248,243,234,0.3)] line-through ml-2">{course.originalPrice}</span>
          </div>
          <motion.button
            className="flex items-center gap-2 text-[var(--gold)] group-hover:text-[var(--ivory)] transition-colors"
            whileHover={{ x: 4 }}
          >
            <span className="font-manrope text-xs uppercase tracking-widest">Enroll</span>
            <ArrowRight size={13} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Courses() {
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const scroll = (dir) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir === 'right' ? 400 : -400, behavior: 'smooth' })
    setTimeout(() => {
      setCanScrollLeft(el.scrollLeft > 0)
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10)
    }, 400)
  }

  return (
    <section id="courses" className="py-28 bg-[var(--charcoal)] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-luxury-alt" />
      
      {/* SVG decorative */}
      <svg className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 opacity-5" viewBox="0 0 200 200">
        <path d="M100,0 L200,100 L100,200 L0,100 Z" stroke="#D4AF37" strokeWidth="2" fill="none" />
        <path d="M100,20 L180,100 L100,180 L20,100 Z" stroke="#D4AF37" strokeWidth="1" fill="none" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="deco-line" />
              <span className="section-label">Signature Courses</span>
            </div>
            <h2 className="font-display text-4xl lg:text-6xl text-[var(--ivory)] leading-tight">
              Master the Art of
              <br />
              <span className="gold-gradient-text italic">Premium Baking</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-start lg:items-end gap-4"
          >
            <p className="font-manrope text-sm text-[rgba(248,243,234,0.5)] max-w-xs lg:text-right leading-relaxed">
              Each course is crafted with cinematic detail, expert instruction, and lifetime access resources.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => scroll('left')}
                className={`w-12 h-12 rounded-full border border-[rgba(212,175,55,0.2)] flex items-center justify-center hover:border-[var(--gold)] transition-all ${!canScrollLeft ? 'opacity-30' : ''}`}
              >
                <ChevronLeft size={18} className="text-[var(--gold)]" />
              </button>
              <button
                onClick={() => scroll('right')}
                className={`w-12 h-12 rounded-full border border-[rgba(212,175,55,0.2)] flex items-center justify-center hover:border-[var(--gold)] transition-all ${!canScrollRight ? 'opacity-30' : ''}`}
              >
                <ChevronRight size={18} className="text-[var(--gold)]" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Horizontal scroll carousel */}
        <div
          ref={scrollRef}
          className="horizontal-scroll-wrapper flex gap-6 pb-4"
        >
          {courses.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <a href="#" className="btn-outline-gold inline-flex items-center gap-2">
            View All Courses
            <ArrowRight size={13} />
          </a>
        </motion.div>
      </div>

      {/* Top wave divider */}
      <div className="absolute top-0 left-0 right-0 -translate-y-px">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 lg:h-20">
          <path d="M0,40 C360,0 1080,80 1440,40 L1440,0 L0,0 Z" fill="#050505" />
        </svg>
      </div>

      {/* Bottom divider - diagonal */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 lg:h-16">
          <path d="M0,60 L1440,0 L1440,60 Z" fill="#050505" />
        </svg>
      </div>
    </section>
  )
}
