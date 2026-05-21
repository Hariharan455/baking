import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Student creations SVG gallery items
const creations = [
  {
    id: 1,
    title: 'Chocolate Mirror Glaze',
    baker: 'Priya S.',
    course: 'Chocolate Couverture',
    colorFrom: '#2d0d0d',
    colorTo: '#1a0808',
    accent: '#D4AF37',
    height: 'h-64',
    svgEmoji: '🎂',
    svgColor: '#8B4513',
  },
  {
    id: 2,
    title: 'Croissant Perfection',
    baker: 'Arjun M.',
    course: 'French Viennoiserie',
    colorFrom: '#2d200e',
    colorTo: '#1a1408',
    accent: '#E5C76B',
    height: 'h-80',
    svgEmoji: '🥐',
    svgColor: '#C4971F',
  },
  {
    id: 3,
    title: 'Sourdough Boule',
    baker: 'Kavya R.',
    course: 'Artisan Bread',
    colorFrom: '#201808',
    colorTo: '#140f04',
    accent: '#F3E4B5',
    height: 'h-56',
    svgEmoji: '🍞',
    svgColor: '#A07820',
  },
  {
    id: 4,
    title: 'Rose Macaron Tower',
    baker: 'Deepthi N.',
    course: 'Macaron Couture',
    colorFrom: '#200820',
    colorTo: '#120514',
    accent: '#D4AF37',
    height: 'h-72',
    svgEmoji: '🌹',
    svgColor: '#8B6914',
  },
  {
    id: 5,
    title: 'Opera Cake Slice',
    baker: 'Rohan K.',
    course: 'Dark Chocolate Opera',
    colorFrom: '#1a0808',
    colorTo: '#0d0504',
    accent: '#E5C76B',
    height: 'h-60',
    svgEmoji: '🍰',
    svgColor: '#7A3A20',
  },
  {
    id: 6,
    title: 'Sugar Flower Cascade',
    baker: 'Ananya T.',
    course: 'Wedding Cake Design',
    colorFrom: '#0d1220',
    colorTo: '#080d14',
    accent: '#F3E4B5',
    height: 'h-80',
    svgEmoji: '💐',
    svgColor: '#6B8914',
  },
]

function GalleryCard({ item, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className={`masonry-item relative overflow-hidden rounded-sm cursor-pointer group ${item.height}`}
      style={{ background: `linear-gradient(160deg, ${item.colorFrom} 0%, ${item.colorTo} 100%)` }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.08, duration: 0.7 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.02 }}
    >
      {/* SVG decoration background */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id={`galleryGlow-${item.id}`} cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor={item.accent} stopOpacity="0.15" />
            <stop offset="100%" stopColor={item.accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="150" cy="100" rx="120" ry="80" fill={`url(#galleryGlow-${item.id})`} />
        <circle cx="150" cy="100" r="60" stroke={item.accent} strokeWidth="0.5" fill="none" opacity="0.2" strokeDasharray="3 6" />
        <circle cx="150" cy="100" r="40" stroke={item.accent} strokeWidth="0.3" fill="none" opacity="0.15" />
        
        {/* Corner accents */}
        <path d="M10,10 L30,10 L30,12 L12,12 L12,30 L10,30 Z" fill={item.accent} opacity="0.3" />
        <path d="M290,10 L270,10 L270,12 L288,12 L288,30 L290,30 Z" fill={item.accent} opacity="0.3" />
        <path d="M10,190 L30,190 L30,188 L12,188 L12,170 L10,170 Z" fill={item.accent} opacity="0.3" />
        <path d="M290,190 L270,190 L270,188 L288,188 L288,170 L290,170 Z" fill={item.accent} opacity="0.3" />
      </svg>

      {/* Central emoji/creation */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="text-center"
          animate={hovered ? { scale: 1.15, y: -8 } : { scale: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <div className="text-6xl mb-2">{item.svgEmoji}</div>
        </motion.div>
      </div>

      {/* Border glow */}
      <motion.div
        className="absolute inset-0 border border-[rgba(212,175,55,0.2)] rounded-sm"
        animate={hovered ? { borderColor: 'rgba(212,175,55,0.6)', boxShadow: '0 0 20px rgba(212,175,55,0.15)' } : {}}
        transition={{ duration: 0.3 }}
      />

      {/* Hover overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="absolute inset-0 flex flex-col justify-end p-4"
            style={{ background: 'linear-gradient(to top, rgba(5,5,5,0.95) 0%, rgba(5,5,5,0.5) 60%, transparent 100%)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="font-manrope text-[0.6rem] uppercase tracking-widest" style={{ color: item.accent }}>
              {item.course}
            </span>
            <p className="font-display text-base text-[var(--ivory)] mt-1 leading-tight">{item.title}</p>
            <p className="font-manrope text-xs text-[rgba(248,243,234,0.5)] mt-1">by {item.baker}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function StudentShowcase() {
  return (
    <section id="showcase" className="py-28 bg-[var(--black)] relative overflow-hidden">
      {/* Diagonal background accent */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, transparent 0%, rgba(212,175,55,0.02) 100%)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="deco-line" />
              <span className="section-label">Community Gallery</span>
            </div>
            <h2 className="font-display text-4xl lg:text-6xl text-[var(--ivory)] leading-tight">
              Student
              <br />
              <span className="gold-gradient-text italic">Creations</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-manrope text-base text-[rgba(248,243,234,0.55)] leading-relaxed">
              Every creation tells a story. Browse the incredible work from our community of passionate bakers who transformed their passion into artistry.
            </p>
            <div className="flex gap-8 mt-8">
              {[['2,400+', 'Graduates'], ['98%', 'Satisfaction'], ['200+', 'Creations Weekly']].map(([num, label]) => (
                <div key={label}>
                  <p className="font-display text-2xl text-[var(--gold)] font-bold">{num}</p>
                  <p className="font-manrope text-xs text-[rgba(248,243,234,0.4)] uppercase tracking-widest">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Masonry Gallery */}
        <div className="masonry-grid">
          {creations.map((item, i) => (
            <GalleryCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cormorant text-2xl text-[rgba(248,243,234,0.6)] italic mb-6">
            "Your masterpiece awaits its canvas."
          </p>
          <a href="#courses" className="btn-gold inline-block">Begin Your Journey</a>
        </motion.div>
      </div>

      {/* SVG Dividers */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0,0 L1440,60 L1440,0 Z" fill="#111111" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16">
          <path d="M0,80 C360,20 1080,60 1440,20 L1440,80 Z" fill="#111111" />
        </svg>
      </div>
    </section>
  )
}
