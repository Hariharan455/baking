import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Courses from '../components/Courses'
import About from '../components/About'
import BakingStyles from '../components/BakingStyles'
import StudentShowcase from '../components/StudentShowcase'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <main className="bg-[var(--black)] text-[var(--ivory)] min-h-screen">
      <Navbar />
      <Hero />
      <Courses />
      <About />
      <BakingStyles />
      <StudentShowcase />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  )
}
