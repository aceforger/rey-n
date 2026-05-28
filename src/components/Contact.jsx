import { contactInfo, authorInfo, book } from '../data'

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0B1215] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10 w-60 h-[1px] bg-[#8B1E1E]"></div>
        <div className="absolute bottom-20 left-20 w-40 h-[1px] bg-[#8B1E1E]"></div>
      </div>

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-3 border border-[#8B1E1E]/40 px-4 py-2 mb-8 font-mono text-xs tracking-[0.2em] uppercase text-[#EAEAEA]/60">
          <span className="text-[#8B1E1E]">◈</span> Make Contact
        </div>

        <h2 className="text-5xl md:text-6xl lg:text-7xl font-cormorant font-bold italic text-[#EAEAEA] mb-6">
          Get the Book
        </h2>
        <p className="text-[#EAEAEA]/50 text-lg mb-12 max-w-md mx-auto font-inter">
          Contact {authorInfo.firstName} to order your copy of "{book.title}"
        </p>

        <div className="border border-[#2A3439] bg-[#2A3439]/20 p-10 inline-block"
          style={{ boxShadow: '0 0 60px rgba(139,30,30,0.1)' }}>
          <div className="w-16 h-16 mx-auto mb-6 border-2 border-[#8B1E1E] rotate-45 flex items-center justify-center">
            <span className="-rotate-45 text-2xl text-[#8B1E1E]">𝓡</span>
          </div>

          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-flex items-center gap-3 px-10 py-5 bg-[#8B1E1E] text-[#EAEAEA] font-mono text-xs tracking-[0.2em] uppercase hover:bg-[#a01e1e] transition-all shadow-lg shadow-[#8B1E1E]/20"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            {contactInfo.email}
          </a>
        </div>
      </div>
    </section>
  )
}