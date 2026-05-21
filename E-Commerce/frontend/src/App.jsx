import { useEffect, useRef } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import HomePage from './pages/HomePage'
import './index.css'

function App() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px)`
    }

    const animate = () => {
      followerX += (mouseX - followerX - 18) * 0.12
      followerY += (mouseY - followerY - 18) * 0.12
      follower.style.transform = `translate(${followerX}px, ${followerY}px)`
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove)
    animate()

    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  return (
    <Router>
      <div className="relative">
        <div ref={cursorRef} className="cursor" />
        <div ref={followerRef} className="cursor-follower" />
        <div className="noise-overlay" />
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#111111',
              color: '#F8F3EA',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              fontFamily: 'Manrope, sans-serif',
              fontSize: '0.85rem',
            },
          }}
        />
      </div>
    </Router>
  )
}

export default App
