import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="app-container">
      {/* Dynamic Mouse Glow Background */}
      <div 
        className="bg-blob" 
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }} 
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Vitor Costa Vianna. Building for the web.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
