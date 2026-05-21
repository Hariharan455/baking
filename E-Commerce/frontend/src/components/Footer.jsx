import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { FaInstagram, FaYoutube, FaFacebook, FaTwitter } from 'react-icons/fa'

const footerLinks = {
  'Academy': ['All Courses', 'Masterclasses', 'Free Lessons', 'Live Sessions', 'Certificates'],
  'Support': ['FAQ', 'Contact Us', 'WhatsApp Chat', 'Refund Policy', 'Terms of Service'],
  'Explore': ['About Chef Aditi', 'Student Gallery', 'Blog & Recipes', 'Press & Media', 'Affiliate Program'],
}

export default function Footer() {
  return (
    <footer className="bg-[var(--black)] border-t border-[rgba(212,175,55,0.08)] relative overflow-hidden">
      {/* SVG background texture */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
          <pattern id="footerPattern" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M10 0 L20 10 L10 20 L0 10 Z" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#footerPattern)" />
        </svg>
      </div>

      {/* Radial glow at top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 70%)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Main footer area */}
        <div className="py-20 grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          
          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 border border-[rgba(212,175,55,0.4)] flex items-center justify-center rotate-45">
                <span className="text-[var(--gold)] font-display font-bold text-base -rotate-45">S</span>
              </div>
              <div>
                <p className="font-display text-xl text-[var(--ivory)] leading-none">Soulful</p>
                <p className="font-manrope text-[0.6rem] tracking-[0.3em] uppercase text-[var(--gold)] leading-none">Baking Academy</p>
              </div>
            </div>

            <p className="font-manrope text-sm text-[rgba(248,243,234,0.5)] leading-relaxed max-w-xs">
              India's most premium online baking academy. Master the art of patisserie, artisan bread, and chocolate work under the guidance of a master pâtissière.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {[FaInstagram, FaYoutube, FaFacebook, FaTwitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="w-9 h-9 border border-[rgba(212,175,55,0.15)] flex items-center justify-center hover:border-[var(--gold)] hover:bg-[rgba(212,175,55,0.05)] transition-all rounded-sm"
                  whileHover={{ y: -3, scale: 1.05 }}
                >
                  <Icon size={14} className="text-[rgba(248,243,234,0.5)]" />
                </motion.a>
              ))}
            </div>

            {/* Newsletter */}
            <div>
              <p className="font-manrope text-xs text-[var(--gold)] uppercase tracking-widest mb-3">Newsletter</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="luxury-input flex-1 text-sm py-2.5"
                />
                <button className="btn-gold px-4 py-2.5">
                  <ArrowRight size={14} />
                </button>
              </div>
              <p className="font-manrope text-[0.65rem] text-[rgba(248,243,234,0.3)] mt-2">Get a free croissant recipe video on signup.</p>
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="flex flex-col gap-5">
              <h4 className="font-manrope text-xs text-[var(--gold)] uppercase tracking-[0.2em] font-bold">{heading}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="font-manrope text-sm text-[rgba(248,243,234,0.5)] hover:text-[var(--gold)] transition-colors duration-200 inline-block"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.15)] to-transparent" />

        {/* Bottom bar */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-manrope text-xs text-[rgba(248,243,234,0.3)]">
            © 2026 Soulful Baking Academy. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] animate-pulse" />
            <p className="font-manrope text-xs text-[rgba(248,243,234,0.4)]">Crafted with love & flour in India</p>
          </div>

          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(item => (
              <a key={item} href="#" className="font-manrope text-xs text-[rgba(248,243,234,0.3)] hover:text-[var(--gold)] transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Giant watermark text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none">
        <p className="font-display text-[8rem] lg:text-[12rem] text-[rgba(212,175,55,0.02)] font-bold whitespace-nowrap leading-none text-center">
          SOULFUL BAKING
        </p>
      </div>
    </footer>
  )
}
