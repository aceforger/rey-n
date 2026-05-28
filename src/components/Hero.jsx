import { authorInfo, book } from '../data'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center bg-[#0B1215] relative overflow-hidden">
      {/* Ocean wave background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full animate-wave" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <path d="M0 500C240 450 480 550 720 500C960 450 1200 550 1440 500L1440 900L0 900Z" fill="#2F6F6D"/>
          <path d="M0 550C240 500 480 600 720 550C960 500 1200 600 1440 550L1440 900L0 900Z" fill="#2A3439" opacity="0.5"/>
          <path d="M0 600C240 550 480 650 720 600C960 550 1200 650 1440 600L1440 900L0 900Z" fill="#2F6F6D" opacity="0.3"/>
        </svg>
      </div>

      {/* Fog effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2A3439]/30 via-transparent to-[#0B1215]/80 animate-fog"></div>

      {/* Crime scene tape */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-[#8B1E1E]/40 animate-tape"
        style={{ backgroundImage: 'repeating-linear-gradient(90deg, #8B1E1E 0px, #8B1E1E 30px, #EAEAEA 30px, #EAEAEA 35px)' }}>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-[#8B1E1E]/40 animate-tape"
        style={{ backgroundImage: 'repeating-linear-gradient(90deg, #8B1E1E 0px, #8B1E1E 30px, #EAEAEA 30px, #EAEAEA 35px)' }}>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="text-center md:text-left">
            {/* Evidence tag */}
            <div className="inline-flex items-center gap-3 border border-[#8B1E1E]/40 px-4 py-2 mb-8 font-mono text-xs tracking-[0.2em] uppercase text-[#EAEAEA]/60">
              <span className="text-[#8B1E1E]">◈</span> Case File No. 2025
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-cormorant font-bold italic text-[#EAEAEA] mb-6 leading-tight">
              {book.title}
            </h1>

            <p className="text-xl md:text-2xl text-[#8B1E1E] mb-6 font-cormorant italic font-light">
              {book.subtitle}
            </p>

            <div className="w-24 h-[1px] bg-gradient-to-r from-[#8B1E1E] to-transparent mb-8 mx-auto md:mx-0"></div>

            <p className="text-[#EAEAEA]/50 text-sm mb-8 font-mono tracking-wider uppercase max-w-md mx-auto md:mx-0">
              {book.setting}
            </p>

            <p className="text-[#EAEAEA]/60 text-lg mb-4 font-cormorant italic">
              by {authorInfo.name}
            </p>

            <p className="text-[#EAEAEA]/40 text-sm mb-10 leading-relaxed max-w-lg mx-auto md:mx-0 font-inter">
              Five lifelong friends. A pact of secrecy. Annual Caribbean getaways. But this time, one of them will not make it home alive.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#book"
                className="px-8 py-4 bg-[#8B1E1E] text-[#EAEAEA] font-mono text-xs tracking-[0.2em] uppercase hover:bg-[#a01e1e] transition-all shadow-lg shadow-[#8B1E1E]/20 text-center"
              >
                Investigate the Book
              </a>
              <a
                href="#about"
                className="px-8 py-4 border border-[#EAEAEA]/20 text-[#EAEAEA]/60 font-mono text-xs tracking-[0.2em] uppercase hover:border-[#EAEAEA]/50 hover:text-[#EAEAEA] transition-all text-center"
              >
                Meet the Author
              </a>
            </div>
          </div>

          {/* Book Cover */}
          <div className="relative mx-auto max-w-sm">
            {/* Crime scene glow */}
            <div className="absolute -inset-6 bg-[#8B1E1E]/10 rounded-full blur-3xl animate-string"></div>

            <div className="relative">
              {/* Evidence frame */}
              <div className="relative bg-[#0B1215] shadow-2xl border border-[#2A3439] overflow-hidden"
                style={{ boxShadow: '0 0 80px rgba(139,30,30,0.15)' }}>
                {/* Evidence number */}
                <div className="absolute top-3 left-3 z-10 bg-[#8B1E1E] text-white text-[10px] font-mono px-2 py-0.5">
                  EVIDENCE #001
                </div>

                <div className="aspect-[3/4]">
                  <img
                    src="/images/island.jpg"
                    alt={book.title}
                    className="w-full h-full object-contain p-2"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-gradient-to-b', 'from-[#2A3439]', 'to-[#0B1215]')
                      e.target.parentElement.innerHTML = `
                        <div class="text-center p-12">
                          <div class="w-20 h-20 mx-auto mb-6 border-2 border-[#8B1E1E] rotate-45 flex items-center justify-center">
                            <span class="-rotate-45 text-3xl text-[#8B1E1E]">🏝️</span>
                          </div>
                          <p class="text-2xl font-cormorant font-bold italic text-[#EAEAEA]">${book.title}</p>
                          <p class="text-[#8B1E1E] text-xs mt-3 font-mono tracking-wider">Cover coming soon</p>
                        </div>
                      `
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Blood spatter decoration */}
            <div className="absolute -top-4 -right-4 w-3 h-3 bg-[#8B1E1E] rounded-full"></div>
            <div className="absolute -top-2 right-2 w-2 h-2 bg-[#8B1E1E] rounded-full opacity-60"></div>
          </div>
        </div>
      </div>

      {/* Red string connecting lines */}
      <div className="absolute bottom-20 left-10 w-40 h-[1px] bg-[#8B1E1E]/20 animate-string hidden lg:block"></div>
      <div className="absolute top-40 right-20 w-60 h-[1px] bg-[#8B1E1E]/20 animate-string hidden lg:block" style={{ animationDelay: '1s' }}></div>
    </section>
  )
}