import { useState, useEffect } from 'react'

const badgePersonas = [
  'Professional Stylists',
  'Fashion Designers & Creative Teams',
  'Boutiques, E-commerce & Brands',
  'Fashion Influencers',
]

const searchPrompts = [
  'minimalist summer outfit',
  'vintage 90s fashion',
  'corporate chic style',
  'boho beach look',
  'streetwear essentials',
]

const brandLogos = [
  { src: 'https://gimg.iminsp.com/shared_images/20260225/391cba89-1c18-45f1-8fb6-6385e25ded2e.png', alt: 'H&M' },
  { src: 'https://gimg.iminsp.com/shared_images/20260225/afa36a85-0e37-44e9-9b3b-1c4a500d25c2.png', alt: 'Rebecca Minkoff' },
  { src: 'https://gimg.iminsp.com/shared_images/20260225/ab221a7e-e936-4f6f-9e2a-c5deb0925c9e.png', alt: 'Calvin Klein' },
  { src: 'https://gimg.iminsp.com/shared_images/20260225/8fccc59d-6c6f-4150-8f1b-4ccce73fecc3.png', alt: 'Michael Kors' },
  { src: 'https://gimg.iminsp.com/shared_images/20260225/a52a2f1b-5c77-41d4-9f46-2bf2278bb20a.png', alt: 'Pretty Little Thing' },
  { src: 'https://gimg.iminsp.com/shared_images/20260225/0cdfca98-7432-44bc-8d6d-c1a060570113.png', alt: 'Ralph Lauren' },
  { src: 'https://gimg.iminsp.com/shared_images/20260225/b61e079f-2f7d-4444-8385-89cf94214ffe.png', alt: 'Vans' },
  { src: 'https://gimg.iminsp.com/shared_images/20260225/491f95c8-099a-44f0-9bcf-72432c93045b.png', alt: 'Mango' },
]

const actionButtons = [
  {
    label: 'Create new design',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="9" cy="9" r="7" stroke="white" strokeWidth="1.5"/>
        <path d="M9 6V12M6 9H12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Get outfit ideas',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 2C6.5 2 4.5 4 4.5 6.5C4.5 8.5 5.5 10 7 11V13C7 13.5 7.5 14 8 14H10C10.5 14 11 13.5 11 13V11C12.5 10 13.5 8.5 13.5 6.5C13.5 4 11.5 2 9 2Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 16H11" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Style an item',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 3L4 6L6 7V15H12V7L14 6L13 3H5Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 3V5C7 6.1 7.9 7 9 7C10.1 7 11 6.1 11 5V3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Calculate parallax values
  const bgOpacity = Math.max(0.15, 1 - scrollY / 800) // starts at 1, fades to 0.15
  const bgScale = 1 + scrollY / 3000 // starts at 1, gradually scales up

  // Badge persona rotation
  const [personaIndex, setPersonaIndex] = useState(0)
  const [personaVisible, setPersonaVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setPersonaVisible(false) // fade out
      setTimeout(() => {
        setPersonaIndex((prev) => (prev + 1) % badgePersonas.length)
        setPersonaVisible(true) // fade in with new text
      }, 400) // wait for fade-out to complete before swapping
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Typewriter effect
  const [promptIndex, setPromptIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    const currentPrompt = searchPrompts[promptIndex]

    if (isTyping) {
      if (displayText.length < currentPrompt.length) {
        const timer = setTimeout(() => {
          setDisplayText(currentPrompt.slice(0, displayText.length + 1))
        }, 60)
        return () => clearTimeout(timer)
      } else {
        // Pause at end, then start deleting
        const timer = setTimeout(() => setIsTyping(false), 2000)
        return () => clearTimeout(timer)
      }
    } else {
      if (displayText.length > 0) {
        const timer = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, 30)
        return () => clearTimeout(timer)
      } else {
        // Move to next prompt
        setPromptIndex((prev) => (prev + 1) % searchPrompts.length)
        setIsTyping(true)
      }
    }
  }, [displayText, isTyping, promptIndex])

  return (
    <div className="relative w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://gimg.iminsp.com/shared_images/20260225/f64f0373-0d79-46bd-86d8-453801ba0d47.png"
          alt=""
          className="w-full h-full object-cover"
          style={{
            opacity: bgOpacity,
            transform: `scale(${bgScale})`,
            transition: 'opacity 0.1s linear, transform 0.1s linear',
          }}
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.7) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 sm:px-6">
        <div className="w-full max-w-[784px] pt-[120px] md:pt-[160px] pb-16 flex flex-col items-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              minWidth: '420px',
              justifyContent: 'center',
            }}
          >
            <img
              src="/images/icon-star.svg"
              alt=""
              className="w-[14px] h-[14px] shrink-0"
            />
            <span className="font-dm-sans font-medium text-[14px] text-white shrink-0">
              Built for
            </span>
            <span
              className="font-dm-sans font-medium text-[14px] text-white whitespace-nowrap"
              style={{
                opacity: personaVisible ? 1 : 0,
                transition: 'opacity 0.4s ease-in-out',
              }}
            >
              {badgePersonas[personaIndex]}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-center mb-6">
            <span className="block font-playfair font-bold text-[40px] md:text-[60px] text-white tracking-[-1.5px] leading-[1.1]">
              Your All-in-One
            </span>
            <span className="block font-playfair font-bold text-[56px] md:text-[100px] gradient-text tracking-[-2.5px] leading-[1.2]">
              Styling Studio.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="font-dm-sans font-light text-[18px] md:text-[20px] text-center mb-10"
            style={{ color: 'rgba(186,186,186,0.9)' }}
          >
            Build studio-quality visuals from any product
          </p>

          {/* Search bar */}
          <div className="relative w-full max-w-[784px] mb-8">
            <div
              className="relative flex items-center h-[56px] md:h-[64px] rounded-2xl px-3 md:px-4 backdrop-blur-md"
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              {/* Plus icon button */}
              <button
                className="shrink-0 flex items-center justify-center w-[32px] h-[32px] md:w-[36px] md:h-[36px] rounded-lg transition-all duration-200 hover:bg-white/10 hover:scale-110"
                aria-label="Add"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 4V16M4 10H16"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {/* Text */}
              <span className="flex-1 px-3 font-dm-sans text-[14px] md:text-[16px] text-white truncate">
                {displayText}
                <span className="inline-block w-[2px] h-[18px] bg-white/60 ml-0.5 align-middle" style={{ animation: 'blink 1s step-end infinite' }} />
              </span>

              {/* Send button - horizontal right arrow */}
              <button
                className="shrink-0 flex items-center justify-center w-[34px] h-[34px] md:w-[38px] md:h-[38px] bg-black rounded-xl transition-transform duration-200 hover:scale-110"
                aria-label="Send"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 9H15M15 9L10 4M15 9L10 14"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
            {actionButtons.map((btn) => (
              <button
                key={btn.label}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-200 hover:bg-white/20 hover:scale-105"
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              >
                {btn.icon}
                <span className="font-dm-sans font-medium text-[14px] text-white tracking-[-0.14px]">
                  {btn.label}
                </span>
              </button>
            ))}
          </div>

          {/* Stats Row */}
          <div
            className="w-full pt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6"
            style={{ borderTop: '1px solid rgba(255,255,255,0.2)' }}
          >
            {/* Stat 1 */}
            <div className="text-center">
              <div className="font-montserrat font-bold text-[48px] text-white leading-tight">
                10
              </div>
              <div className="font-dm-sans font-medium text-[18px] text-white/90 mb-2">
                Minutes
              </div>
              <p className="font-dm-sans text-[14px] text-white/60">
                Compress <span className="font-bold text-white">10 hours</span>{' '}
                of styling communication into{' '}
                <span className="font-bold text-white">10 minutes</span>
              </p>
            </div>

            {/* Stat 2 */}
            <div className="text-center">
              <div className="font-montserrat font-bold text-[48px] text-white leading-tight">
                100M
              </div>
              <div className="font-dm-sans font-medium text-[18px] text-white/90 mb-2">
                Products
              </div>
              <p className="font-dm-sans text-[14px] text-white/60">
                Access to{' '}
                <span className="font-bold text-white">real products</span> from{' '}
                <span className="font-bold text-white">top fashion brands</span>
              </p>
            </div>

            {/* Stat 3 */}
            <div className="text-center">
              <div className="font-montserrat font-bold text-[48px] text-white leading-tight">
                1
              </div>
              <div className="font-dm-sans font-medium text-[18px] text-white/90 mb-2">
                Platform
              </div>
              <p className="font-dm-sans text-[14px] text-white/60">
                All{' '}
                <span className="font-bold text-white">
                  styling tools unified
                </span>{' '}
                in one cohesive workspace
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Brand Marquee - outside overflow-hidden container */}
      <div
        className="relative z-10 w-full"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(0,0,0,1)',
        }}
      >
        <div className="h-[42px] overflow-hidden flex items-center pause-animation">
          <div className="flex animate-marquee items-center gap-[120px]">
            {[...brandLogos, ...brandLogos].map((brand, i) => (
              <img
                key={`${brand.alt}-${i}`}
                src={brand.src}
                alt={brand.alt}
                className="h-[18px] w-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-300 shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
