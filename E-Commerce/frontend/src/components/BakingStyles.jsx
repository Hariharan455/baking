import { motion } from 'framer-motion'

const styles = [
  {
    id: 1,
    title: 'French Patisserie',
    description: 'Macarons, éclairs, mille-feuille — the architectural elegance of French pastry craft.',
    colorFrom: '#2d1a0e',
    colorTo: '#1a0d08',
    accentColor: '#D4AF37',
    svgPath: 'M60,140 Q80,80 120,100 Q160,120 180,80 Q200,50 220,90 Q240,120 260,80 Q280,50 300,100 Q320,130 340,90',
    emoji: '🥐',
  },
  {
    id: 2,
    title: 'Artisan Sourdough',
    description: 'Wild fermentation, blistered crusts, and the ancient alchemy of flour, water, and time.',
    colorFrom: '#1e1408',
    colorTo: '#120d04',
    accentColor: '#E5C76B',
    svgPath: 'M60,100 Q100,60 140,100 Q180,140 220,90 Q260,50 300,100 Q340,140 360,100',
    emoji: '🍞',
  },
  {
    id: 3,
    title: 'Chocolate Couverture',
    description: 'Tempering, ganaches, pralines — the dark science and art of premium chocolate work.',
    colorFrom: '#180808',
    colorTo: '#0d0404',
    accentColor: '#F3E4B5',
    svgPath: 'M40,120 Q80,60 120,120 Q160,180 200,100 Q240,40 280,120 Q320,180 360,120',
    emoji: '🍫',
  },
  {
    id: 4,
    title: 'Sugar Artistry',
    description: 'Blown sugar, spun sugar, and isomalt sculpture — where confectionery becomes fine art.',
    colorFrom: '#18120e',
    colorTo: '#0a0808',
    accentColor: '#D4AF37',
    svgPath: 'M60,100 Q90,50 130,90 Q170,130 210,60 Q250,20 290,80 Q330,130 360,80',
    emoji: '🍬',
  },
]

// Baking style card SVG illustration
const StyleIllustration = ({ emoji, accentColor, svgPath }) => (
  <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id={`styleGlow-${accentColor}`} cx="50%" cy="50%" r="60%">
        <stop offset="0%" stopColor={accentColor} stopOpacity="0.15" />
        <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Glow background */}
    <ellipse cx="200" cy="100" rx="150" ry="80" fill={`url(#styleGlow-${accentColor})`} />
    
    {/* Decorative wave */}
    <path d={svgPath} stroke={accentColor} strokeWidth="1.5" fill="none" opacity="0.4" strokeLinecap="round" />
    <path d={svgPath} stroke={accentColor} strokeWidth="0.5" fill="none" opacity="0.2" strokeLinecap="round" transform="translate(0, 20)" />
    
    {/* Centered decorative circle */}
    <circle cx="200" cy="100" r="40" stroke={accentColor} strokeWidth="1" fill="none" opacity="0.2" strokeDasharray="4 8" />
    <circle cx="200" cy="100" r="25" stroke={accentColor} strokeWidth="0.5" fill="none" opacity="0.3" />
    
    {/* Corner dots */}
    {[[60,40],[340,40],[60,160],[340,160]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="3" fill={accentColor} opacity="0.3" />
    ))}
  </svg>
)

export default function BakingStyles() {
  return (
    <section id="styles" className="py-28 bg-[var(--charcoal)] relative overflow-hidden">
      {/* Large decorative text */}
      <div className="absolute top-10 left-0 right-0 text-center pointer-events-none select-none overflow-hidden">
        <span className="font-display text-[12rem] font-bold text-[rgba(212,175,55,0.03)] whitespace-nowrap">
          SIGNATURE
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="deco-line" />
            <span className="section-label">Baking Disciplines</span>
            <div className="deco-line" />
          </div>
          <h2 className="font-display text-4xl lg:text-6xl text-[var(--ivory)] leading-tight">
            Signature <span className="gold-gradient-text italic">Baking Styles</span>
          </h2>
          <p className="font-manrope text-base text-[rgba(248,243,234,0.5)] max-w-xl mx-auto mt-6 leading-relaxed">
            Four pillars of the Soulful Baking curriculum — each a world of flavor, texture, and technique.
          </p>
        </motion.div>

        {/* Alternating zig-zag layout */}
        <div className="space-y-0">
          {styles.map((style, i) => (
            <motion.div
              key={style.id}
              className={`grid grid-cols-1 lg:grid-cols-2 items-center gap-0 ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Image side */}
              <div className={`relative h-72 lg:h-80 overflow-hidden ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(135deg, ${style.colorFrom} 0%, ${style.colorTo} 100%)` }}
                />
                <StyleIllustration
                  emoji={style.emoji}
                  accentColor={style.accentColor}
                  svgPath={style.svgPath}
                />
                
                {/* Large emoji centered */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    className="text-8xl"
                    animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
                    transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {style.emoji}
                  </motion.span>
                </div>

                {/* Gold border on side */}
                <div className={`absolute top-0 bottom-0 w-px ${i % 2 === 0 ? 'right-0' : 'left-0'}`}
                  style={{ background: `linear-gradient(to bottom, transparent, ${style.accentColor}, transparent)`, opacity: 0.3 }}
                />
              </div>

              {/* Content side */}
              <div className={`p-12 lg:p-16 bg-[rgba(5,5,5,0.5)] ${i % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-manrope text-[0.65rem] uppercase tracking-[0.25em]" style={{ color: style.accentColor }}>
                    Course Collection {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display text-3xl lg:text-4xl text-[var(--ivory)] mb-4 leading-tight">
                  {style.title}
                </h3>
                <p className="font-manrope text-base text-[rgba(248,243,234,0.55)] leading-relaxed mb-8">
                  {style.description}
                </p>

                {/* Progress bar showing course depth */}
                <div className="space-y-3 mb-8">
                  {['Beginner', 'Intermediate', 'Advanced'].map((level, li) => (
                    <div key={level}>
                      <div className="flex justify-between mb-1">
                        <span className="font-manrope text-xs text-[rgba(248,243,234,0.4)] uppercase tracking-widest">{level}</span>
                        <span className="font-manrope text-xs" style={{ color: style.accentColor }}>
                          {[4, 6, 3][li]} courses
                        </span>
                      </div>
                      <div className="progress-track">
                        <motion.div
                          className="progress-fill"
                          style={{ background: `linear-gradient(90deg, ${style.accentColor}, ${style.accentColor}88)` }}
                          initial={{ width: 0 }}
                          whileInView={{ width: ['40%', '70%', '30%'][li] }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: 0.2 * li, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <motion.a
                  href="#courses"
                  className="inline-flex items-center gap-2 font-manrope text-xs uppercase tracking-widest group"
                  style={{ color: style.accentColor }}
                  whileHover={{ x: 6 }}
                >
                  <span>Explore Collection</span>
                  <svg width="20" height="1" className="group-hover:w-8 transition-all duration-300">
                    <line x1="0" y1="0.5" x2="20" y2="0.5" stroke="currentColor" strokeWidth="1" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Side decorative elements */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-64 bg-gradient-to-b from-transparent via-[rgba(212,175,55,0.2)] to-transparent" />
      <div className="absolute left-0 top-1/3 w-px h-64 bg-gradient-to-b from-transparent via-[rgba(212,175,55,0.1)] to-transparent" />
    </section>
  )
}
