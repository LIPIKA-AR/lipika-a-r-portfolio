import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechnicalSkills from './components/Skills'
import Services from './components/Services'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Leadership from './components/Leadership'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
      offset: 50,
      easing: 'ease-out-cubic',
    })
  }, [])

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#ff2a2a] selection:text-white overflow-x-hidden">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechnicalSkills />
        <Services />
        <Projects />
        <Experience />
        <Leadership />
        <SoftSkills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
