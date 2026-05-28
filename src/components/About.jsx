import { authorInfo } from '../data'

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#2A3439] relative overflow-hidden">
      {/* Evidence board lines */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-80 h-[1px] bg-[#8B1E1E]"></div>
        <div className="absolute top-40 right-20 w-60 h-[1px] bg-[#8B1E1E]"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-[1px] bg-[#8B1E1E]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 border border-[#8B1E1E]/40 px-4 py-2 mb-6 font-mono text-xs tracking-[0.2em] uppercase text-[#EAEAEA]/60">
            <span className="text-[#8B1E1E]">◈</span> Author Profile
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-cormorant font-bold italic text-[#EAEAEA] mb-4">
            {authorInfo.fullName}
          </h2>
          <p className="text-[#EAEAEA]/50 text-sm font-mono tracking-wider uppercase">{authorInfo.genre}</p>
          <div className="w-20 h-[1px] bg-[#8B1E1E] mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-12 gap-16 max-w-5xl mx-auto">
          {/* Left - Profile */}
          <div className="md:col-span-5">
            <div className="relative">
              {/* Evidence frame */}
              <div className="relative bg-[#0B1215] border border-[#2A3439] overflow-hidden shadow-xl"
                style={{ boxShadow: '0 0 60px rgba(139,30,30,0.1)' }}>
                <div className="absolute top-3 left-3 z-10 bg-[#8B1E1E] text-white text-[10px] font-mono px-2 py-0.5">
                  SUBJECT
                </div>
                <div className="aspect-square">
                  <img
                    src="/images/profile.png"
                    alt={authorInfo.fullName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-[#0B1215]')
                      e.target.parentElement.innerHTML = `
                        <div class="text-center p-8">
                          <div class="w-20 h-20 mx-auto mb-4 border-2 border-[#8B1E1E] rotate-45 flex items-center justify-center">
                            <span class="-rotate-45 text-3xl text-[#8B1E1E]">R</span>
                          </div>
                          <p class="text-[#EAEAEA] font-cormorant text-xl font-bold italic">${authorInfo.fullName}</p>
                        </div>
                      `
                    }}
                  />
                </div>
              </div>

              {/* Location tag */}
              <div className="mt-4 flex items-center gap-2 text-[#EAEAEA]/40 font-mono text-xs tracking-wider">
                <span className="text-[#8B1E1E]">📍</span> {authorInfo.location}
              </div>
            </div>
          </div>

          {/* Right - Details */}
          <div className="md:col-span-7 space-y-8">
            {/* Bio - Dossier style */}
            <div className="border border-[#2A3439] p-6 bg-[#0B1215]/50">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#8B1E1E] text-xs font-mono tracking-wider">DOSSIER</span>
                <div className="flex-1 h-[1px] bg-[#2A3439]"></div>
              </div>
              <p className="text-[#EAEAEA]/70 leading-relaxed text-lg font-inter">
                {authorInfo.bio}
              </p>
            </div>

            {/* Verse */}
            <div className="border-l-4 border-[#8B1E1E] pl-6 py-2">
              <p className="text-[#EAEAEA]/50 text-xs font-mono tracking-wider uppercase mb-2">Personal Motto</p>
              <p className="text-[#EAEAEA]/80 italic font-cormorant text-lg leading-relaxed">
                "{authorInfo.verse}"
              </p>
            </div>

            <a
              href={`mailto:${authorInfo.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#8B1E1E] text-[#EAEAEA] font-mono text-xs tracking-[0.2em] uppercase hover:bg-[#a01e1e] transition-all shadow-lg shadow-[#8B1E1E]/20"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}