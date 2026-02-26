import { useState, useEffect } from 'react'

const searchPrompts = [
  'minimalist summer outfit',
  'vintage 90s fashion',
  'corporate chic style',
  'boho beach look',
  'streetwear essentials',
]

interface FloatingSearchBarProps {
  isVisible: boolean
}

export default function FloatingSearchBar({ isVisible }: FloatingSearchBarProps) {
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
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none"
      style={{
        paddingBottom: '24px',
      }}
    >
      <div
        className="pointer-events-auto w-full max-w-[480px] mx-4"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(100px)',
          transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1), transform 400ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div
          className="flex items-center h-[56px] rounded-2xl px-3 backdrop-blur-xl"
          style={{
            background: 'rgba(0, 0, 0, 0.75)',
            border: '1px solid rgba(255,255,255,0.15)',
            boxShadow: '0px 8px 32px rgba(0,0,0,0.3), 0px 2px 8px rgba(0,0,0,0.2)',
          }}
        >
          {/* Plus icon button */}
          <button
            className="shrink-0 flex items-center justify-center w-[36px] h-[36px] rounded-lg hover:bg-white/10 transition-all duration-200 hover:scale-110"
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
          <span className="flex-1 px-3 font-dm-sans text-[15px] text-white/70 truncate">
            {displayText}
            <span
              className="inline-block w-[2px] h-[16px] bg-white/50 ml-0.5 align-middle"
              style={{ animation: 'blink 1s step-end infinite' }}
            />
          </span>

          {/* Send button - horizontal right arrow */}
          <button
            className="shrink-0 flex items-center justify-center w-[38px] h-[38px] bg-white rounded-xl hover:bg-gray-100 transition-all duration-200 hover:scale-110"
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
                stroke="#1a1a1a"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
