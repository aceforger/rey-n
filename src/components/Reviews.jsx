import { reviews } from '../data'

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-[#2A3439] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 border border-[#8B1E1E]/40 px-4 py-2 mb-6 font-mono text-xs tracking-[0.2em] uppercase text-[#EAEAEA]/60">
            <span className="text-[#8B1E1E]">◈</span> Witness Statements
          </div>
          <h2 className="text-5xl md:text-6xl font-cormorant font-bold italic text-[#EAEAEA]">
            What Readers Say
          </h2>
          <div className="w-20 h-[1px] bg-[#8B1E1E] mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="border border-[#2A3439] bg-[#0B1215]/50 p-8 hover:border-[#8B1E1E]/30 transition-all">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#8B1E1E]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
                <span className="ml-2 text-[#EAEAEA]/80 font-cormorant italic text-lg">{review.headline}</span>
              </div>

              <p className="text-[#EAEAEA]/60 leading-relaxed text-sm font-inter mb-6">
                "{review.text}"
              </p>

              <div className="border-t border-[#2A3439] pt-4 flex items-center justify-between">
                <div>
                  <p className="text-[#EAEAEA]/80 font-mono text-xs tracking-wider">{review.name}</p>
                  <p className="text-[#EAEAEA]/30 text-[10px] font-mono mt-1">{review.date} · {review.format}</p>
                </div>
                <span className="text-[#7DBB4C] text-[10px] font-mono">CASE FILE</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}