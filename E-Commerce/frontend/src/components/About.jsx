import { motion } from 'framer-motion'
import { Award, BookOpen, Users, Star } from 'lucide-react'

// Chef portrait SVG illustration
const ChefPortrait = () => (
  <svg viewBox="0 0 500 600" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <defs>
      <radialGradient id="portraitBg" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#2d1a0e" stopOpacity="1" />
        <stop offset="100%" stopColor="#050505" stopOpacity="1" />
      </radialGradient>
      <radialGradient id="skinTone" cx="40%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#C4845C" />
        <stop offset="100%" stopColor="#8B5A3C" />
      </radialGradient>
      <radialGradient id="jacketGrad" cx="50%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#F5F5F0" />
        <stop offset="100%" stopColor="#D5D5D0" />
      </radialGradient>
      <radialGradient id="hairGrad" cx="50%" cy="20%" r="60%">
        <stop offset="0%" stopColor="#1a0d00" />
        <stop offset="100%" stopColor="#2d1a0a" />
      </radialGradient>
      <filter id="portraitGlow">
        <feGaussianBlur stdDeviation="20" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <radialGradient id="glowRing" cx="50%" cy="50%" r="50%">
        <stop offset="60%" stopColor="#D4AF37" stopOpacity="0" />
        <stop offset="90%" stopColor="#D4AF37" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect width="500" height="600" fill="url(#portraitBg)" />
    
    {/* Glow ring behind figure */}
    <ellipse cx="250" cy="300" rx="200" ry="250" fill="url(#glowRing)" />
    
    {/* Gold accent lines */}
    <line x1="50" y1="100" x2="100" y2="100" stroke="#D4AF37" strokeWidth="1" opacity="0.4" />
    <line x1="50" y1="110" x2="80" y2="110" stroke="#D4AF37" strokeWidth="0.5" opacity="0.3" />
    <line x1="400" y1="500" x2="450" y2="500" stroke="#D4AF37" strokeWidth="1" opacity="0.4" />
    <line x1="420" y1="510" x2="450" y2="510" stroke="#D4AF37" strokeWidth="0.5" opacity="0.3" />
    
    {/* Chef jacket body */}
    <path d="M80 600 L80 380 Q80 340 150 320 L250 310 L350 320 Q420 340 420 380 L420 600 Z" fill="url(#jacketGrad)" />
    
    {/* Chef jacket lapels */}
    <path d="M250 310 L200 400 L250 370 L300 400 Z" fill="#E8E8E3" />
    
    {/* Jacket buttons */}
    {[430, 470, 510, 550].map((y, i) => (
      <circle key={i} cx="250" cy={y} r="5" fill="#D4AF37" opacity="0.7" />
    ))}
    
    {/* Gold trim on collar */}
    <path d="M200 400 L250 370 L300 400" stroke="#D4AF37" strokeWidth="2" fill="none" opacity="0.6" />
    
    {/* Neck */}
    <rect x="220" y="270" width="60" height="60" rx="15" fill="url(#skinTone)" />
    
    {/* Head */}
    <ellipse cx="250" cy="220" rx="90" ry="100" fill="url(#skinTone)" />
    
    {/* Hair */}
    <path d="M160 190 Q165 110 250 115 Q335 110 340 190 Q330 160 250 155 Q170 160 160 190 Z" fill="url(#hairGrad)" />
    
    {/* Chef hat */}
    <rect x="165" y="90" width="170" height="55" rx="4" fill="white" />
    <path d="M165 95 Q250 70 335 95" stroke="white" strokeWidth="3" fill="white" />
    <ellipse cx="250" cy="95" rx="95" ry="30" fill="white" />
    <ellipse cx="250" cy="95" rx="85" ry="22" fill="white" />
    {/* Hat puff top */}
    <ellipse cx="250" cy="70" rx="75" ry="50" fill="white" />
    {/* Hat band */}
    <rect x="165" y="143" width="170" height="10" rx="2" fill="#D4AF37" opacity="0.6" />
    
    {/* Facial features - eyes */}
    <ellipse cx="222" cy="235" rx="10" ry="7" fill="#2d1a0e" />
    <ellipse cx="278" cy="235" rx="10" ry="7" fill="#2d1a0e" />
    <circle cx="224" cy="233" r="3" fill="#1a0d08" />
    <circle cx="280" cy="233" r="3" fill="#1a0d08" />
    {/* Eye shine */}
    <circle cx="227" cy="232" r="1.5" fill="white" />
    <circle cx="283" cy="232" r="1.5" fill="white" />
    
    {/* Eyebrows */}
    <path d="M212 222 Q222 217 232 220" stroke="#2d1a0e" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M268 220 Q278 217 288 222" stroke="#2d1a0e" strokeWidth="3" fill="none" strokeLinecap="round" />
    
    {/* Nose */}
    <path d="M245 248 Q240 258 245 265 Q250 268 255 265 Q260 258 255 248" fill="#A06040" opacity="0.5" />
    
    {/* Smile */}
    <path d="M228 282 Q250 298 272 282" stroke="#7a3a20" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    
    {/* Ear */}
    <ellipse cx="163" cy="230" rx="12" ry="18" fill="url(#skinTone)" />
    <ellipse cx="337" cy="230" rx="12" ry="18" fill="url(#skinTone)" />
    
    {/* Arms - holding a bowl */}
    <path d="M80 450 Q80 500 150 520 Q200 535 250 530" stroke="url(#jacketGrad)" strokeWidth="50" fill="none" strokeLinecap="round" />
    <path d="M420 450 Q420 500 350 520 Q300 535 250 530" stroke="url(#jacketGrad)" strokeWidth="50" fill="none" strokeLinecap="round" />
    
    {/* Hands */}
    <ellipse cx="170" cy="525" rx="30" ry="22" fill="url(#skinTone)" />
    <ellipse cx="330" cy="525" rx="30" ry="22" fill="url(#skinTone)" />
    
    {/* Mixing bowl */}
    <path d="M185 535 Q250 570 315 535 L305 560 Q250 585 195 560 Z" fill="#C4971F" opacity="0.8" />
    <ellipse cx="250" cy="535" rx="65" ry="12" fill="#D4AF37" opacity="0.6" />
    
    {/* Flour/ingredient particles around */}
    {[[120, 350],[380, 380],[90,280],[410,300],[130,480],[370,460]].map(([x,y],i) => (
      <circle key={i} cx={x} cy={y} r="3" fill="white" opacity="0.2" />
    ))}
    
    {/* Bottom gradient fade */}
    <rect x="0" y="500" width="500" height="100" fill="url(#portraitBg)" opacity="0.6" />
  </svg>
)

const achievements = [
  { icon: Award, value: '15+', label: 'Years Experience' },
  { icon: BookOpen, value: '48', label: 'Master Courses' },
  { icon: Users, value: '2,400+', label: 'Students Trained' },
  { icon: Star, value: '4.9', label: 'Average Rating' },
]

const ingredientIcons = [
  { emoji: '🥚', x: '10%', y: '20%', size: '2rem', delay: 0 },
  { emoji: '🧈', x: '85%', y: '15%', size: '1.8rem', delay: 1 },
  { emoji: '🌾', x: '5%', y: '65%', size: '2rem', delay: 2 },
  { emoji: '🍫', x: '90%', y: '60%', size: '1.8rem', delay: 1.5 },
  { emoji: '🍋', x: '15%', y: '85%', size: '1.6rem', delay: 0.5 },
  { emoji: '🌿', x: '80%', y: '80%', size: '1.8rem', delay: 2.5 },
]

export default function About() {
  return (
    <section id="about" className="py-28 bg-[var(--black)] relative overflow-hidden">
      {/* SVG Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <pattern id="hexPattern" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M5,1 L9,3.5 L9,6.5 L5,9 L1,6.5 L1,3.5 Z" stroke="#D4AF37" strokeWidth="0.3" fill="none" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#hexPattern)" />
        </svg>
      </div>

      {/* Floating ingredient icons */}
      {ingredientIcons.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl pointer-events-none select-none"
          style={{ left: item.x, top: item.y, fontSize: item.size }}
          animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 5 + i, delay: item.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Editorial split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left — Chef Portrait */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Frame decorations */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-[rgba(212,175,55,0.15)] rounded-sm" />
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-[rgba(212,175,55,0.08)] rounded-sm" />
            
            {/* Portrait container */}
            <div className="relative glass border border-[rgba(212,175,55,0.15)] rounded-sm overflow-hidden h-[580px]">
              <ChefPortrait />
              
              {/* Gold overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,5,5,0.6)] via-transparent to-transparent" />
              
              {/* Experience badge */}
              <motion.div
                className="absolute bottom-8 left-8 glass-gold rounded-sm p-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <p className="font-display text-3xl text-[var(--gold)] font-bold">15+</p>
                <p className="font-manrope text-xs text-[rgba(248,243,234,0.6)] uppercase tracking-widest">Years of Artistry</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Editorial Content */}
          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          >
            <div className="flex items-center gap-4">
              <div className="deco-line" />
              <span className="section-label">The Artisan</span>
            </div>

            <div>
              <h2 className="font-display text-4xl lg:text-5xl text-[var(--ivory)] leading-tight mb-2">
                Chef Aditi
              </h2>
              <h3 className="font-cormorant text-2xl text-[var(--gold)] italic font-light">
                Master Pâtissière & Founder
              </h3>
            </div>

            {/* Signature style gold accent line */}
            <div className="w-24 h-px bg-gradient-to-r from-[var(--gold)] to-transparent" />

            <div className="space-y-4">
              <p className="font-manrope text-base text-[rgba(248,243,234,0.65)] leading-relaxed">
                Trained at Le Cordon Bleu Paris, Chef Aditi brings over 15 years of European pastry mastery back to India. Her philosophy marries the precision of classical French technique with the warmth of South Asian flavours.
              </p>
              <p className="font-manrope text-base text-[rgba(248,243,234,0.65)] leading-relaxed">
                Featured in <em className="text-[var(--gold)]">Vogue India</em>, <em className="text-[var(--gold)]">Condé Nast Traveller</em>, and named one of Asia's most influential pastry chefs, her courses transform passionate bakers into true artisans.
              </p>
            </div>

            {/* Achievements grid */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="glass-gold rounded-sm p-5 hover-gold-border"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <item.icon size={20} className="text-[var(--gold)] mb-3" />
                  <p className="font-display text-2xl text-[var(--ivory)] font-bold">{item.value}</p>
                  <p className="font-manrope text-xs text-[rgba(248,243,234,0.5)] uppercase tracking-widest mt-1">{item.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Signature */}
            <div className="flex items-center gap-4 pt-2">
              <div>
                <svg viewBox="0 0 200 60" className="w-40 h-10" style={{ filter: 'drop-shadow(0 0 8px rgba(212,175,55,0.3))' }}>
                  <path d="M10,50 Q30,10 50,30 Q70,50 90,25 Q110,5 130,30 Q150,50 170,20 Q185,10 190,25"
                    stroke="#D4AF37" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M40,45 Q60,35 80,42"
                    stroke="#D4AF37" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.5" />
                </svg>
                <p className="font-manrope text-[0.65rem] text-[rgba(248,243,234,0.4)] uppercase tracking-widest">Chef Aditi</p>
              </div>
              <div className="h-10 w-px bg-[rgba(212,175,55,0.2)]" />
              <div>
                <p className="font-cormorant text-lg text-[var(--gold)] italic">"Baking is love made edible."</p>
              </div>
            </div>

            <motion.a
              href="#courses"
              className="btn-gold self-start flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Learn from the Master
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
