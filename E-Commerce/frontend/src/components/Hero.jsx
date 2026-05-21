import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, ArrowRight, ChevronDown } from 'lucide-react'

// SVG Particle Component
const GoldParticle = ({ x, y, size, delay, duration }) => (
  <motion.div
    className="absolute rounded-full bg-[var(--gold)]"
    style={{ width: size, height: size, left: `${x}%`, top: `${y}%` }}
    animate={{
      y: [0, -80, 0],
      x: [0, Math.random() * 30 - 15, 0],
      opacity: [0, 0.6, 0],
      scale: [0, 1, 0],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
)

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 1,
  delay: Math.random() * 5,
  duration: Math.random() * 4 + 4,
}))

// Cinematic Hero Images using CSS gradients and SVG
const HeroImage = () => (
  <div className="relative w-full h-full">
    {/* Main cinematic cake composition */}
    <div
      className="absolute inset-0"
      style={{
        background: `
          radial-gradient(ellipse 60% 80% at 60% 40%, rgba(139, 69, 19, 0.8) 0%, transparent 60%),
          radial-gradient(ellipse 80% 60% at 30% 70%, rgba(101, 67, 33, 0.6) 0%, transparent 50%),
          radial-gradient(ellipse 40% 40% at 80% 20%, rgba(212, 175, 55, 0.3) 0%, transparent 50%),
          linear-gradient(135deg, #050505 0%, #1a0a00 40%, #2d1a0e 70%, #050505 100%)
        `
      }}
    />
    
    {/* Floating cake SVG illustration */}
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 600 700"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="cakeGold" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#8B6914" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="plateGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E5C76B" />
          <stop offset="100%" stopColor="#8B6914" />
        </radialGradient>
        <radialGradient id="cakeBody" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#6B3A2A" />
          <stop offset="40%" stopColor="#3D1F14" />
          <stop offset="100%" stopColor="#1A0B08" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="8" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="softBlur">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <linearGradient id="chocolateFlow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8B4513" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#2D1810" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      
      {/* Background glow */}
      <ellipse cx="300" cy="350" rx="200" ry="250" fill="url(#cakeGold)" opacity="0.3" filter="url(#softBlur)" />
      
      {/* Plate */}
      <ellipse cx="300" cy="560" rx="160" ry="20" fill="url(#plateGrad)" opacity="0.6" />
      
      {/* Cake base - bottom tier */}
      <path d="M140 520 Q140 480 300 480 Q460 480 460 520 L450 560 Q450 580 300 580 Q150 580 150 560 Z" fill="url(#cakeBody)" />
      <ellipse cx="300" cy="480" rx="160" ry="20" fill="#4A2818" />
      
      {/* Chocolate drip */}
      <path d="M200 480 Q195 500 198 510 Q200 490 205 480" fill="url(#chocolateFlow)" opacity="0.8" />
      <path d="M260 476 Q255 510 258 525 Q262 498 268 476" fill="url(#chocolateFlow)" opacity="0.8" />
      <path d="M330 478 Q325 508 328 520 Q332 500 338 478" fill="url(#chocolateFlow)" opacity="0.8" />
      <path d="M390 482 Q385 505 388 515 Q392 495 398 482" fill="url(#chocolateFlow)" opacity="0.8" />
      
      {/* Middle tier */}
      <path d="M180 410 Q180 375 300 375 Q420 375 420 410 L410 450 Q410 470 300 470 Q190 470 190 450 Z" fill="url(#cakeBody)" />
      <ellipse cx="300" cy="375" rx="120" ry="16" fill="#4A2818" />
      
      {/* More chocolate drips on middle */}
      <path d="M220 375 Q215 400 218 408 Q222 390 228 375" fill="url(#chocolateFlow)" opacity="0.8" />
      <path d="M290 372 Q285 398 288 408 Q292 390 298 372" fill="url(#chocolateFlow)" opacity="0.8" />
      <path d="M355 376 Q350 400 353 408 Q357 390 363 376" fill="url(#chocolateFlow)" opacity="0.8" />
      
      {/* Top tier */}
      <path d="M220 290 Q220 262 300 262 Q380 262 380 290 L373 325 Q373 345 300 345 Q227 345 227 325 Z" fill="url(#cakeBody)" />
      <ellipse cx="300" cy="262" rx="80" ry="12" fill="#4A2818" />
      
      {/* Gold dust on top */}
      <ellipse cx="300" cy="262" rx="70" ry="10" fill="#D4AF37" opacity="0.3" filter="url(#glow)" />
      
      {/* Decorative gold border lines on tiers */}
      <path d="M140 500 Q300 510 460 500" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.4" />
      <path d="M180 430 Q300 440 420 430" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.4" />
      <path d="M220 318 Q300 328 380 318" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.4" />
      
      {/* Candles */}
      <rect x="280" y="220" width="8" height="45" rx="2" fill="#F3E4B5" />
      <rect x="312" y="226" width="7" height="38" rx="2" fill="#E5C76B" />
      
      {/* Flames */}
      <motion.g>
        <ellipse cx="284" cy="216" rx="5" ry="9" fill="#FFB347" opacity="0.9" filter="url(#glow)" />
        <ellipse cx="284" cy="215" rx="3" ry="6" fill="#FFD700" opacity="0.8" />
        <ellipse cx="315.5" cy="222" rx="4" ry="8" fill="#FFB347" opacity="0.9" filter="url(#glow)" />
        <ellipse cx="315.5" cy="221" rx="2.5" ry="5" fill="#FFD700" opacity="0.8" />
      </motion.g>

      {/* Gold leaf decorations */}
      <g filter="url(#glow)" opacity="0.6">
        <path d="M265 370 Q270 360 280 365 Q275 375 265 370Z" fill="#D4AF37" />
        <path d="M320 370 Q325 360 335 365 Q330 375 320 370Z" fill="#D4AF37" />
        <path d="M235 475 Q240 465 250 470 Q245 480 235 475Z" fill="#D4AF37" />
        <path d="M350 475 Q355 465 365 470 Q360 480 350 475Z" fill="#D4AF37" />
      </g>
      
      {/* Floating flour/sugar particles */}
      {[
        {cx: 170, cy: 200, r: 3},
        {cx: 420, cy: 240, r: 2},
        {cx: 480, cy: 350, r: 4},
        {cx: 120, cy: 400, r: 2},
        {cx: 500, cy: 430, r: 3},
        {cx: 150, cy: 300, r: 2},
        {cx: 440, cy: 150, r: 3},
        {cx: 200, cy: 150, r: 2},
      ].map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill="white" opacity="0.3" />
      ))}
      
      {/* Gold shimmer overlay */}
      <ellipse cx="300" cy="300" rx="180" ry="220" fill="url(#cakeGold)" opacity="0.15" />
    </svg>
    
    {/* Ambient light glow */}
    <div
      className="absolute inset-0"
      style={{
        background: 'radial-gradient(ellipse 50% 60% at 60% 45%, rgba(212, 175, 55, 0.08) 0%, transparent 70%)'
      }}
    />
  </div>
)

export default function Hero() {
  const heroRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const glow = glowRef.current
    if (!hero || !glow) return

    const handleMouse = (e) => {
      const rect = hero.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      glow.style.background = `radial-gradient(600px at ${x}% ${y}%, rgba(212,175,55,0.06) 0%, transparent 70%)`
    }

    hero.addEventListener('mousemove', handleMouse)
    return () => hero.removeEventListener('mousemove', handleMouse)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
  }

  return (
    <section ref={heroRef} className="relative min-h-screen bg-luxury overflow-hidden" id="hero">
      {/* Mouse follow glow */}
      <div ref={glowRef} className="absolute inset-0 pointer-events-none z-10 transition-all duration-300" />

      {/* Particles */}
      <div className="particles-container z-10">
        {particles.map(p => <GoldParticle key={p.id} {...p} />)}
      </div>

      {/* Background gradient layers */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 80% at 70% 50%, rgba(30, 15, 5, 0.95) 0%, rgba(5,5,5,1) 100%)'
          }}
        />
      </div>

      {/* SVG geometric decorations */}
      <svg className="absolute top-0 right-0 w-96 h-96 opacity-10" viewBox="0 0 400 400">
        <circle cx="300" cy="100" r="200" stroke="#D4AF37" strokeWidth="1" fill="none" strokeDasharray="4 8" />
        <circle cx="300" cy="100" r="150" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
        <circle cx="300" cy="100" r="100" stroke="#D4AF37" strokeWidth="0.5" fill="none" strokeDasharray="2 6" />
      </svg>
      
      <svg className="absolute bottom-0 left-0 w-72 h-72 opacity-10" viewBox="0 0 300 300">
        <rect x="50" y="50" width="200" height="200" stroke="#D4AF37" strokeWidth="1" fill="none" strokeDasharray="4 8" transform="rotate(45 150 150)" />
        <rect x="70" y="70" width="160" height="160" stroke="#D4AF37" strokeWidth="0.5" fill="none" transform="rotate(45 150 150)" />
      </svg>

      {/* Main Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-12 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full pt-20">
          
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8"
          >
            {/* Section Label */}
            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <div className="deco-line" />
              <span className="section-label">Premium Baking Academy</span>
            </motion.div>

            {/* Headline */}
            <motion.div variants={itemVariants}>
              <h1 className="font-display text-5xl lg:text-7xl text-[var(--ivory)] leading-[1.05] font-bold">
                Baking With
                <br />
                <span className="shimmer-text italic">Elegance</span>
                <br />
                <span className="text-[var(--ivory)]">& Soul</span>
              </h1>
            </motion.div>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="font-manrope text-base lg:text-lg text-[rgba(248,243,234,0.6)] leading-relaxed max-w-md"
            >
              Master premium baking techniques through immersive online classes crafted for passionate creators. Every lesson is a journey into artistry.
            </motion.p>

            {/* Stats row */}
            <motion.div variants={itemVariants} className="flex items-center gap-10">
              {[
                { num: '2,400+', label: 'Students' },
                { num: '48', label: 'Courses' },
                { num: '4.9★', label: 'Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl text-[var(--gold)] font-bold">{stat.num}</p>
                  <p className="font-manrope text-xs text-[rgba(248,243,234,0.5)] uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row flex-wrap items-start gap-4">
              <a href="#courses" className="btn-gold flex items-center gap-2">
                Explore Courses
                <ArrowRight size={14} />
              </a>
              <button className="btn-outline-gold flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-full border border-[var(--gold)] flex items-center justify-center group-hover:bg-[rgba(212,175,55,0.1)] transition-colors">
                  <Play size={12} className="text-[var(--gold)] ml-0.5" fill="currentColor" />
                </div>
                Watch Preview
              </button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mt-4 mb-10">
              <div className="flex -space-x-2">
                {['#8B6914', '#6B4F1A', '#A07820', '#7A5C10', '#C4971F'].map((c, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[var(--charcoal)]"
                    style={{ background: `radial-gradient(circle at 35% 35%, ${c}ee, ${c}88)` }}
                  />
                ))}
              </div>
              <p className="font-manrope text-xs text-[rgba(248,243,234,0.5)]">
                Joined by <span className="text-[var(--gold)]">2,400+</span> passionate bakers
              </p>
            </motion.div>
          </motion.div>

          {/* Right — Cinematic cake visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="relative h-[500px] lg:h-[680px]"
          >
            {/* Outer glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              style={{
                background: 'conic-gradient(from 0deg, transparent 0%, rgba(212,175,55,0.08) 30%, rgba(212,175,55,0.15) 50%, rgba(212,175,55,0.08) 70%, transparent 100%)',
                borderRadius: '50%',
              }}
            />

            {/* Image container */}
            <motion.div
              className="relative w-full h-full"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <HeroImage />

              {/* Floating info cards */}
              <motion.div
                className="absolute top-28 right-4 glass-gold rounded-sm p-4 max-w-[160px] z-30"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                style={{ animation: 'float 5s ease-in-out infinite' }}
              >
                <p className="font-manrope text-[0.65rem] text-[var(--gold)] uppercase tracking-widest mb-1">Featured</p>
                <p className="font-display text-sm text-[var(--ivory)] leading-tight">Dark Chocolate Opera</p>
                <p className="font-manrope text-[0.65rem] text-[rgba(248,243,234,0.5)] mt-1">Advanced Masterclass</p>
              </motion.div>

              <motion.div
                className="absolute bottom-16 left-2 glass-gold rounded-sm p-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 }}
                style={{ animation: 'float 7s ease-in-out infinite 2s' }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="font-manrope text-[0.65rem] text-[rgba(248,243,234,0.7)]">Live Session Today</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Gold glow at base */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center bottom, rgba(212,175,55,0.2) 0%, transparent 70%)',
                filter: 'blur(20px)'
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="font-manrope text-[0.6rem] text-[rgba(248,243,234,0.4)] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={16} className="text-[var(--gold)]" />
        </motion.div>
      </motion.div>

      {/* Bottom wave SVG */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 lg:h-20">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#111111" />
        </svg>
      </div>
    </section>
  )
}
