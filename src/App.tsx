import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import WhoItsFor from './components/WhoItsFor'
import FromOurUsers from './components/FromOurUsers'
import Footer from './components/Footer'
import FloatingSearchBar from './components/FloatingSearchBar'

function App() {
  const [isCompact, setIsCompact] = useState(false)
  const [showFloatingSearch, setShowFloatingSearch] = useState(false)
  const [isFooterVisible, setIsFooterVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsCompact(scrollY > 100 && window.innerWidth >= 768)
      // Show floating search bar when scrolled past hero search bar (approximately 500px)
      // but hide when footer is visible
      setShowFloatingSearch(scrollY > 500 && !isFooterVisible)
    }
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsCompact(false)
      } else {
        setIsCompact(window.scrollY > 100)
      }
    }
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [isFooterVisible])

  // Observe footer visibility
  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsFooterVisible(entry.isIntersecting)
        })
      },
      { threshold: 0.1 }
    )

    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const elements = document.querySelectorAll('.scroll-reveal')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen">
      <Header isCompact={isCompact} />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <Features />
        <section id="who-its-for">
          <WhoItsFor />
        </section>
        <FromOurUsers />
        <Footer />
      </main>
      <FloatingSearchBar isVisible={showFloatingSearch} />
    </div>
  )
}

export default App
