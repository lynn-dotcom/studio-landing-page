import { useState, useEffect } from 'react'

const productLinks = [
  { label: "Home", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "Who it's for", href: "#who-its-for" },
];

const companyLinks = [
  { label: "About", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Contact", href: "#" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

const socialIcons = [
  { name: "Instagram", icon: "/images/social-instagram.svg" },
  { name: "TikTok", icon: "/images/social-tiktok.svg" },
  { name: "LinkedIn", icon: "/images/social-linkedin.svg" },
  { name: "Discord", icon: "/images/social-discord.svg" },
];

function PlusIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 4V16M4 10H16"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 9H15M15 9L10 4M15 9L10 14"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Footer() {
  const searchPrompts = [
    'minimalist summer outfit',
    'vintage 90s fashion',
    'corporate chic style',
    'boho beach look',
    'streetwear essentials',
  ]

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
        setPromptIndex((prev) => (prev + 1) % searchPrompts.length)
        setIsTyping(true)
      }
    }
  }, [displayText, isTyping, promptIndex])

  return (
    <footer className="relative bg-footer-bg overflow-hidden">
      {/* Decorative blur circles */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full translate-x-1/2 -translate-y-1/2"
        style={{
          background: "rgba(49, 65, 88, 0.2)",
          filter: "blur(64px)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full -translate-x-1/2 translate-y-1/2"
        style={{
          background: "rgba(30, 41, 57, 0.3)",
          filter: "blur(64px)",
        }}
        aria-hidden="true"
      />

      {/* CTA Area */}
      <div
        className="relative border-b"
        style={{
          minHeight: "575px",
          borderColor: "#1e2939",
        }}
      >
        {/* Background image */}
        <img
          src="https://gimg.iminsp.com/shared_images/20260225/0f70731c-8775-45a9-800f-a32fc59dd02f.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        />

        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.7), rgba(0,0,0,0.8))",
          }}
          aria-hidden="true"
        />

        {/* CTA Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-[575px] px-6 py-20">
          <div className="max-w-[896px] mx-auto text-center">
            {/* Heading */}
            <h2
              className="font-playfair font-bold text-[36px] md:text-[60px] text-white"
              style={{ letterSpacing: "-0.6px" }}
            >
              Your All-in-One
            </h2>
            <h2
              className="font-playfair font-bold text-[36px] md:text-[60px] gradient-text"
              style={{ letterSpacing: "-0.6px" }}
            >
              Styling Studio.
            </h2>

            {/* Subtitle */}
            <p className="mt-6 font-dm-sans font-light text-[20px] md:text-[24px]" style={{ color: "#d3d3d3" }}>
              Build studio-quality visuals from any product
            </p>

            {/* Search bar */}
            <div
              className="mt-10 mx-auto max-w-[672px] h-16 rounded-2xl flex items-center px-3 md:px-4 backdrop-blur-md"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              {/* Plus icon */}
              <button className="shrink-0 flex items-center justify-center w-[36px] h-[36px] rounded-lg transition-all duration-200 hover:bg-white/10 hover:scale-110" aria-label="Add item">
                <PlusIcon />
              </button>

              {/* Placeholder text */}
              <span className="flex-1 px-3 font-dm-sans text-[16px] text-white truncate text-left">
                {displayText}
                <span
                  className="inline-block w-[2px] h-[18px] bg-white/60 ml-0.5 align-middle"
                  style={{ animation: 'blink 1s step-end infinite' }}
                />
              </span>

              {/* Send button - horizontal right arrow */}
              <button
                className="shrink-0 w-[38px] h-[38px] bg-black rounded-xl flex items-center justify-center hover:bg-gray-900 transition-all duration-200 hover:scale-110"
                aria-label="Submit search"
              >
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links Area */}
      <div className="relative z-10 max-w-[1200px] mx-auto pt-20 px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16">
          {/* Column 1: Brand */}
          <div>
            <img
              src="https://gimg.iminsp.com/shared_images/20260225/a67aaedf-d184-4621-8a18-90a5b7e3d90d.png"
              alt="Gensmo Studio"
              className="w-[171px] h-[48px] object-contain"
            />
            <p className="mt-6 font-dm-sans text-[16px] text-text-muted leading-relaxed">
              Build studio-quality visuals from any product
            </p>

            {/* Social icons */}
            <div className="mt-6 flex items-center gap-3">
              {socialIcons.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors hover:bg-white/10"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                  aria-label={social.name}
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="w-5 h-5"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Product */}
          <div>
            <h3
              className="font-montserrat font-bold text-[18px] text-white"
              style={{ letterSpacing: "-0.18px" }}
            >
              Product
            </h3>
            <nav className="mt-6 flex flex-col gap-4">
              {productLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-dm-sans text-[16px] text-text-muted hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3
              className="font-montserrat font-bold text-[18px] text-white"
              style={{ letterSpacing: "-0.18px" }}
            >
              Company
            </h3>
            <nav className="mt-6 flex flex-col gap-4">
              {companyLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-dm-sans text-[16px] text-text-muted hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 4: Legal */}
          <div>
            <h3
              className="font-montserrat font-bold text-[18px] text-white"
              style={{ letterSpacing: "-0.18px" }}
            >
              Legal
            </h3>
            <nav className="mt-6 flex flex-col gap-4">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-dm-sans text-[16px] text-text-muted hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Copyright Bar */}
        <div
          className="mt-16 pt-6 flex flex-col md:flex-row items-center justify-between gap-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <span className="font-dm-sans text-[14px] text-text-muted">
            &copy; 2026 Gensmo.
          </span>
          <span className="font-dm-sans text-[14px] text-text-light">
            Your All-in-One Styling Studio.
          </span>
        </div>

        {/* Bottom spacing */}
        <div className="h-8" />
      </div>
    </footer>
  );
}
