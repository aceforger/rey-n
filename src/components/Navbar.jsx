import { useState, useEffect } from 'react'
import { navLinks, authorInfo } from '../data'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
      const sections = navLinks.map(link => link.href.replace('#', ''))
      const scrollPosition = window.scrollY + 100
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      setIsMobileMenuOpen(false)
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${
      isScrolled 
        ? 'bg-[#0B1215]/95 backdrop-blur-xl border-b border-[#8B1E1E]/30' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-8 h-8 border-2 border-[#8B1E1E] rotate-45 group-hover:rotate-90 transition-transform duration-500"></div>
              <span className="absolute inset-0 flex items-center justify-center text-[#8B1E1E] text-xs font-mono font-bold">R</span>
            </div>
            <span className={`font-cormorant text-xl font-bold italic tracking-wide transition-colors ${
              isScrolled ? 'text-[#EAEAEA]' : 'text-[#EAEAEA]'
            }`}>
              {authorInfo.name}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-2 text-xs tracking-[0.2em] uppercase transition-all duration-500 font-mono ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-[#8B1E1E]'
                    : 'text-[#EAEAEA]/50 hover:text-[#EAEAEA]'
                }`}
              >
                {link.name}
                {activeSection === link.href.replace('#', '') && (
                  <div className="h-[1px] bg-[#8B1E1E] mt-1 animate-string"></div>
                )}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="ml-6 px-6 py-2.5 border border-[#8B1E1E]/50 text-[#EAEAEA] text-xs tracking-[0.2em] uppercase hover:bg-[#8B1E1E]/10 hover:border-[#8B1E1E] transition-all duration-500 font-mono"
            >
              Get the Book
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[#EAEAEA] hover:text-[#8B1E1E] transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-[#0B1215]/98 backdrop-blur-xl border border-[#8B1E1E]/30 mt-2 p-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-4 py-3 text-xs tracking-[0.2em] uppercase transition-colors font-mono ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-[#8B1E1E] bg-[#8B1E1E]/10'
                    : 'text-[#EAEAEA]/50 hover:text-[#EAEAEA] hover:bg-[#8B1E1E]/5'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="block mt-3 px-4 py-3 border border-[#8B1E1E]/50 text-[#EAEAEA] text-center text-xs tracking-[0.2em] uppercase hover:bg-[#8B1E1E]/10 transition-all font-mono"
            >
              Get the Book
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}