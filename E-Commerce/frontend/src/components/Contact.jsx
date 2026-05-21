import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { FaInstagram, FaYoutube, FaFacebook } from 'react-icons/fa'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    toast.success('Message sent! We\'ll respond within 2 hours.')
    setForm({ name: '', email: '', subject: '', message: '' })
    setLoading(false)
  }

  const contactInfo = [
    { icon: Mail, label: 'Email Us', value: 'hello@soulfulbaking.in' },
    { icon: Phone, label: 'WhatsApp', value: '+91 98765 43210' },
    { icon: MapPin, label: 'Studio', value: 'Mumbai, Maharashtra, India' },
  ]

  return (
    <section id="contact" className="py-28 bg-[var(--charcoal)] relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)'
        }}
      />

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
            <span className="section-label">Get in Touch</span>
            <div className="deco-line" />
          </div>
          <h2 className="font-display text-4xl lg:text-6xl text-[var(--ivory)] leading-tight">
            Begin Your
            <br />
            <span className="gold-gradient-text italic">Baking Story</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
          {/* Left — Contact Info */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-8"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <p className="font-cormorant text-2xl text-[rgba(248,243,234,0.7)] italic leading-relaxed">
                "Every great baker starts with a single conversation. Let's begin yours."
              </p>
              <p className="font-manrope text-xs text-[var(--gold)] mt-3 uppercase tracking-widest">— Chef Aditi</p>
            </div>

            <div className="w-16 h-px bg-gradient-to-r from-[var(--gold)] to-transparent" />

            <div className="space-y-6">
              {contactInfo.map((item) => (
                <motion.div
                  key={item.label}
                  className="flex items-start gap-4 group"
                  whileHover={{ x: 4 }}
                >
                  <div className="w-10 h-10 border border-[rgba(212,175,55,0.2)] flex items-center justify-center group-hover:border-[var(--gold)] transition-colors flex-shrink-0">
                    <item.icon size={15} className="text-[var(--gold)]" />
                  </div>
                  <div>
                    <p className="font-manrope text-xs text-[var(--gold)] uppercase tracking-widest">{item.label}</p>
                    <p className="font-manrope text-sm text-[rgba(248,243,234,0.7)] mt-0.5">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="font-manrope text-xs text-[rgba(248,243,234,0.4)] uppercase tracking-widest mb-4">Follow Our Journey</p>
              <div className="flex gap-4">
                {[FaInstagram, FaYoutube, FaFacebook].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    className="w-10 h-10 border border-[rgba(212,175,55,0.2)] flex items-center justify-center hover:border-[var(--gold)] hover:bg-[rgba(212,175,55,0.05)] transition-all"
                    whileHover={{ y: -3 }}
                  >
                    <Icon size={15} className="text-[rgba(248,243,234,0.6)]" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Newsletter quick signup */}
            <div className="glass-gold rounded-sm p-6">
              <p className="font-display text-lg text-[var(--ivory)] mb-1">Get a Free Lesson</p>
              <p className="font-manrope text-xs text-[rgba(248,243,234,0.5)] mb-4">Subscribe and receive our signature croissant recipe video free.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="luxury-input flex-1 text-sm py-2.5"
                />
                <button className="btn-gold px-4 py-2.5 text-xs">
                  <Send size={13} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-dark rounded-sm p-8 lg:p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="font-manrope text-xs text-[var(--gold)] uppercase tracking-widest block mb-2">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="Your full name"
                    className="luxury-input"
                    required
                  />
                </div>
                <div>
                  <label className="font-manrope text-xs text-[var(--gold)] uppercase tracking-widest block mb-2">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="luxury-input"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-manrope text-xs text-[var(--gold)] uppercase tracking-widest block mb-2">Subject</label>
                <select
                  value={form.subject}
                  onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                  className="luxury-input"
                  required
                >
                  <option value="" disabled className="bg-[var(--charcoal)]">Select a topic</option>
                  <option value="courses" className="bg-[var(--charcoal)]">Course Enquiry</option>
                  <option value="access" className="bg-[var(--charcoal)]">Course Access</option>
                  <option value="payment" className="bg-[var(--charcoal)]">Payment Support</option>
                  <option value="collab" className="bg-[var(--charcoal)]">Collaboration</option>
                  <option value="other" className="bg-[var(--charcoal)]">Other</option>
                </select>
              </div>

              <div>
                <label className="font-manrope text-xs text-[var(--gold)] uppercase tracking-widest block mb-2">Message</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  placeholder="Tell us about your baking journey and how we can help..."
                  rows={5}
                  className="luxury-input resize-none"
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="btn-gold w-full flex items-center justify-center gap-3"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                disabled={loading}
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-[var(--black)] border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={14} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* SVG Dividers */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0,0 L1440,60 L1440,0 Z" fill="#050505" />
        </svg>
      </div>
    </section>
  )
}
