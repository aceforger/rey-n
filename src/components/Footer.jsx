import { authorInfo, navLinks } from '../data'

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="bg-[#060A0C] text-[#EAEAEA]">
      {/* Launch Portal */}
      <div className="border-b border-[#8B1E1E]/20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-cormorant font-bold italic mb-1">Ready to Publish?</h3>
              <p className="text-[#EAEAEA]/40 text-sm font-inter">Access the go-live portal for your book</p>
            </div>
            <a
              href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-[#0B1215] font-mono font-bold text-xs tracking-wider uppercase hover:from-yellow-300 hover:via-yellow-200 hover:to-yellow-400 transition-all shadow-lg overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                🚀 Launch & Go-Live Portal
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 border border-[#8B1E1E] rotate-45 flex items-center justify-center">
                <span className="-rotate-45 text-[#8B1E1E] text-xs font-bold">R</span>
              </div>
              <p className="text-lg font-cormorant font-bold italic">{authorInfo.fullName}</p>
            </div>
            <p className="text-[#EAEAEA]/30 text-sm font-inter leading-relaxed">
              Author of psychological thrillers and detective mysteries. Based in {authorInfo.location}.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-wider uppercase mb-4 text-[#8B1E1E]">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-[#EAEAEA]/30 hover:text-[#8B1E1E] transition-colors text-xs font-mono tracking-wider uppercase"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs tracking-wider uppercase mb-4 text-[#8B1E1E]">Contact</h4>
            <a
              href={`mailto:${authorInfo.email}`}
              className="text-[#EAEAEA]/30 hover:text-[#8B1E1E] transition-colors text-xs font-mono"
            >
              {authorInfo.email}
            </a>
            <p className="text-[#EAEAEA]/15 text-[10px] mt-6 font-inter italic border-l border-[#8B1E1E]/30 pl-3">
              "One will not make it back home alive."
            </p>
          </div>
        </div>

        <div className="border-t border-[#EAEAEA]/5 mt-12 pt-8 text-center">
          <p className="text-[#EAEAEA]/15 text-[10px] font-mono tracking-wider uppercase">
            &copy; {new Date().getFullYear()} {authorInfo.fullName} | Island Flava
          </p>
        </div>
      </div>
    </footer>
  )
}