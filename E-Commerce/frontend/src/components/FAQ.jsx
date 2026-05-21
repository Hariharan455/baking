import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'How long do I have access to the courses after purchase?',
    a: 'Each course grants you a premium access window of 10–15 days from the date of purchase. This creates a focused, immersive learning experience. You can re-enroll anytime, and admins can extend access on request.',
  },
  {
    q: 'Are the videos downloadable?',
    a: 'Videos are streamed securely via our private video infrastructure and are not downloadable, ensuring content protection. However, all recipe PDFs, technique sheets, and resource guides are fully downloadable and yours to keep forever.',
  },
  {
    q: 'What skill level is required to join?',
    a: 'We offer courses across all levels — Beginner, Intermediate, Advanced, and Expert. Each course listing clearly states its prerequisites. Beginners are warmly welcome; no prior baking experience is needed for our foundational courses.',
  },
  {
    q: 'What is the payment process? Is it secure?',
    a: "We use Razorpay for all transactions — India's most trusted payment gateway. Your payment is processed securely with bank-grade encryption. We accept UPI, cards, net banking, and EMI options.",
  },
  {
    q: 'Can I access Soulful Baking on my phone or tablet?',
    a: 'Absolutely. Our platform is fully responsive and optimized for all screen sizes — desktop, tablet, and mobile. Watch your classes anywhere, anytime within your access window.',
  },
  {
    q: 'Do you offer refunds?',
    a: "We offer a 24-hour satisfaction guarantee. If you're not completely satisfied within 24 hours of your first lesson, contact our support team for a full refund — no questions asked.",
  },
  {
    q: 'Will I receive a certificate upon completion?',
    a: 'Yes! Upon completing a course, you receive a premium digital certificate from Soulful Baking signed by Chef Aditi. This certificate is shareable on LinkedIn and recognized by culinary establishments across India.',
  },
  {
    q: 'How do live sessions work?',
    a: 'We host monthly live masterclass sessions exclusively for enrolled students. These are interactive Zoom-based sessions where Chef Aditi demonstrates techniques, answers questions in real-time, and reviews student creations.',
  },
]

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      className="faq-item py-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.6 }}
    >
      <button
        className="w-full flex items-start justify-between gap-6 text-left group"
        onClick={() => setOpen(!open)}
      >
        <div className="flex gap-5 items-start">
          <span
            className="font-manrope text-xs uppercase tracking-widest mt-1 flex-shrink-0 transition-colors"
            style={{ color: open ? 'var(--gold)' : 'rgba(212,175,55,0.4)' }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <span
            className={`font-display text-lg leading-snug transition-colors duration-300 ${
              open ? 'text-[var(--gold)]' : 'text-[var(--ivory)] group-hover:text-[var(--gold-soft)]'
            }`}
          >
            {faq.q}
          </span>
        </div>
        <div
          className={`flex-shrink-0 w-8 h-8 border rounded-full flex items-center justify-center transition-all duration-300 ${
            open
              ? 'border-[var(--gold)] bg-[rgba(212,175,55,0.1)]'
              : 'border-[rgba(212,175,55,0.2)] group-hover:border-[rgba(212,175,55,0.4)]'
          }`}
        >
          {open ? (
            <Minus size={13} className="text-[var(--gold)]" />
          ) : (
            <Plus size={13} className="text-[rgba(212,175,55,0.6)]" />
          )}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="pt-4 pl-10">
              <p className="font-manrope text-sm text-[rgba(248,243,234,0.6)] leading-relaxed">
                {faq.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-28 bg-[var(--black)] relative overflow-hidden">
      {/* Background SVG */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="faqGrid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D4AF37" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#faqGrid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12">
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
            <span className="section-label">Questions & Answers</span>
            <div className="deco-line" />
          </div>
          <h2 className="font-display text-4xl lg:text-6xl text-[var(--ivory)] leading-tight">
            Frequently
            <br />
            <span className="gold-gradient-text italic">Asked Questions</span>
          </h2>
          <p className="font-manrope text-base text-[rgba(248,243,234,0.5)] max-w-lg mx-auto mt-6">
            Everything you need to know about the Soulful Baking experience.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="border-t border-[rgba(212,175,55,0.1)]">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Still have questions CTA */}
        <motion.div
          className="text-center mt-16 glass-gold rounded-sm p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-display text-2xl text-[var(--ivory)] mb-3">Still have questions?</p>
          <p className="font-manrope text-sm text-[rgba(248,243,234,0.5)] mb-8">
            Our team is here to guide you. Reach out and we'll respond within 2 hours.
          </p>
          <a href="#contact" className="btn-gold inline-block">Talk to Us</a>
        </motion.div>
      </div>
    </section>
  )
}
