import { useState } from 'react'

interface HeaderProps {
  isCompact: boolean;
}

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Features', href: '#features' },
  { label: "Who it's for", href: '#who-its-for' },
  { label: 'Seed User Program', href: 'https://co-sign.studio.gensmo.com/', badge: 'Hot', external: true },
]

export default function Header({ isCompact }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center">
      <div
        className="relative w-full"
        style={{
          maxWidth: isCompact ? '780px' : '100%',
          marginTop: isCompact ? '12px' : '0px',
          transition: 'max-width 500ms cubic-bezier(0.4, 0, 0.2, 1), margin-top 500ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{
            height: isCompact ? '56px' : '64px',
            paddingLeft: isCompact ? '10px' : '32px',
            paddingRight: isCompact ? '10px' : '32px',
            borderRadius: isCompact ? '999px' : '0px',
            backgroundColor: isCompact ? 'rgba(255,255,255,0.95)' : '#f0f0f0',
            border: isCompact ? '1px solid rgba(0,0,0,0.08)' : 'none',
            borderBottom: isCompact ? 'none' : '1px solid #d9d9d9',
            boxShadow: isCompact
              ? '0px 4px 20px rgba(0,0,0,0.08), 0px 2px 8px rgba(0,0,0,0.04)'
              : 'none',
            transition: 'all 500ms cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Left side: Logo + Nav */}
          <div className="flex items-center gap-8">
            {/* Logo */}
            <a href="#hero" className="shrink-0">
              <img
                src={
                  isCompact
                    ? 'https://gimg.iminsp.com/shared_images/20260225/303a01da-ddb3-4306-a9dc-d3b5488dd53f.png'
                    : 'https://gimg.iminsp.com/shared_images/20260225/182e05c4-0970-4749-a52d-d75c2ae0514a.png'
                }
                alt="Gensmo Studio"
                className="object-contain transition-all duration-500"
                style={{
                  height: isCompact ? '36px' : '32px',
                  width: isCompact ? '36px' : 'auto',
                }}
              />
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="group font-dm-sans font-medium text-[14px] text-[#374151] hover:text-[#111827] transition-colors py-1 flex items-center gap-2"
                >
                  <span className="relative">
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#111827] transition-all duration-300 ease-out group-hover:w-full" />
                  </span>
                  {link.badge && (
                    <img src="/images/hot-badge.svg" alt={link.badge} className="h-[14px] w-auto" />
                  )}
                </a>
              ))}
            </nav>
          </div>

          {/* Right side: CTA with gradient border */}
          <div
            className="hidden md:inline-flex rounded-full p-[2px] transition-all duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(90deg, #FFC37F 0%, #FF95D8 100%)',
            }}
          >
            <a
              href="https://starquest.feishu.cn/share/base/form/shrcn5Pqw5k3YiDpoxVM57hcYsb"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#1f2937] hover:bg-[#111827] font-dm-sans font-medium text-white rounded-full whitespace-nowrap transition-all duration-200"
              style={{
                padding: isCompact ? '8px 16px' : '10px 20px',
                fontSize: isCompact ? '13px' : '14px',
              }}
            >
              Join waiting list
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[2px] bg-[#374151] transition-all duration-300 ${
                mobileMenuOpen ? 'rotate-45 translate-y-[5px]' : ''
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-[#374151] transition-all duration-300 ${
                mobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-[#374151] transition-all duration-300 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-[5px]' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-all duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: '64px' }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/20"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Menu panel */}
        <div
          className={`absolute top-4 left-4 right-4 rounded-xl p-6 transition-all duration-300 ${
            mobileMenuOpen
              ? 'translate-y-0 opacity-100'
              : '-translate-y-4 opacity-0'
          }`}
          style={{
            backgroundColor: '#f5f5f5',
            border: '1px solid #d9d9d9',
            boxShadow: '0px 4px 20px rgba(0,0,0,0.1)',
          }}
        >
          <nav className="flex flex-col gap-4 mb-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="font-dm-sans font-medium text-[17px] text-[#374151] hover:text-[#111827] transition-colors py-2 flex items-center gap-2"
              >
                {link.label}
                {link.badge && (
                  <img src="/images/hot-badge.svg" alt={link.badge} className="h-[14px] w-auto" />
                )}
              </a>
            ))}
          </nav>
          <a
            href="https://starquest.feishu.cn/share/base/form/shrcn5Pqw5k3YiDpoxVM57hcYsb"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center px-5 py-3 bg-[#1f2937] hover:bg-[#111827] font-dm-sans font-medium text-[15px] text-white rounded-full w-full transition-colors"
          >
            Join waiting list
          </a>
        </div>
      </div>
    </header>
  )
}
