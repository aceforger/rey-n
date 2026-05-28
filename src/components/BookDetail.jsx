import { book } from '../data'

export default function BookDetail() {
  return (
    <section id="book" className="py-24 bg-[#0B1215] relative overflow-hidden">
      {/* Crime scene grid */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(90deg, #EAEAEA 1px, transparent 1px), linear-gradient(0deg, #EAEAEA 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}>
      </div>

      {/* Red string connections */}
      <div className="absolute top-20 left-20 w-60 h-[1px] bg-[#8B1E1E]/15 animate-string hidden lg:block"></div>
      <div className="absolute bottom-40 right-20 w-40 h-[1px] bg-[#8B1E1E]/15 animate-string hidden lg:block" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 border border-[#8B1E1E]/40 px-4 py-2 mb-6 font-mono text-xs tracking-[0.2em] uppercase text-[#EAEAEA]/60">
            <span className="text-[#8B1E1E]">◈</span> Case File
          </div>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-cormorant font-bold italic text-[#EAEAEA] mb-4 leading-none">
            {book.title}
          </h2>
          <p className="text-xl md:text-2xl text-[#8B1E1E] font-cormorant italic">{book.subtitle}</p>
          <div className="w-20 h-[1px] bg-[#8B1E1E] mx-auto mt-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          {/* Book Cover */}
          <div className="relative mx-auto max-w-sm">
            <div className="relative bg-[#0B1215] shadow-2xl border border-[#2A3439] overflow-hidden"
              style={{ boxShadow: '0 0 80px rgba(139,30,30,0.15)' }}>
              <div className="absolute top-3 left-3 z-10 bg-[#8B1E1E] text-white text-[10px] font-mono px-2 py-0.5">
                EVIDENCE #001
              </div>
              <div className="aspect-[3/4]">
                <img
                  src={book.coverImage}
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
                      </div>
                    `
                  }}
                />
              </div>
            </div>
          </div>

          {/* Book Details */}
          <div className="space-y-6">
            {/* Synopsis - Dossier style */}
            <div className="border border-[#2A3439] p-6 bg-[#2A3439]/30">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#8B1E1E] text-xs font-mono tracking-wider">SYNOPSIS</span>
                <div className="flex-1 h-[1px] bg-[#2A3439]"></div>
              </div>
              <p className="text-[#EAEAEA]/70 leading-relaxed text-sm font-inter">
                {book.description}
              </p>
            </div>

            <div className="border border-[#2A3439] p-6 bg-[#2A3439]/20">
              <p className="text-[#EAEAEA]/60 leading-relaxed text-sm font-inter">
                {book.description2}
              </p>
            </div>

            {/* Key evidence */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="border border-[#8B1E1E]/20 p-3">
                <p className="text-[#7DBB4C] text-lg">🏝️</p>
                <p className="text-[#EAEAEA]/40 text-[10px] font-mono uppercase tracking-wider mt-1">Caribbean</p>
              </div>
              <div className="border border-[#8B1E1E]/20 p-3">
                <p className="text-[#8B1E1E] text-lg">🔍</p>
                <p className="text-[#EAEAEA]/40 text-[10px] font-mono uppercase tracking-wider mt-1">Detectives</p>
              </div>
              <div className="border border-[#8B1E1E]/20 p-3">
                <p className="text-[#EAEAEA]/40 text-lg">⚠️</p>
                <p className="text-[#EAEAEA]/40 text-[10px] font-mono uppercase tracking-wider mt-1">Serial Killer</p>
              </div>
            </div>

            <p className="text-[#EAEAEA]/50 text-sm leading-relaxed font-inter italic border-l-2 border-[#8B1E1E] pl-4">
              {book.description3}
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#8B1E1E] text-[#EAEAEA] font-mono text-xs tracking-[0.2em] uppercase hover:bg-[#a01e1e] transition-all shadow-lg shadow-[#8B1E1E]/20"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
              Order This Book
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}