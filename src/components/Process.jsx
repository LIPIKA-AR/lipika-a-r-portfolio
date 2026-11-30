import { skillsContent } from '../data/portfolioData'

export default function Process() {
  return (
    <section id="process" className="py-24 bg-black text-white relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#ff2a2a] uppercase">
            {skillsContent.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
            {skillsContent.heading}
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mt-3">
            {skillsContent.description}
          </p>
        </div>

        {/* 4 Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsContent.cards.map((card) => (
            <div
              key={card.number}
              className="relative p-6 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-[#ff2a2a]/60 transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="text-4xl font-black text-neutral-800 group-hover:text-[#ff2a2a]/40 transition-colors">
                  {card.number}
                </span>
                <h3 className="text-xl font-bold text-white mt-4 mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {card.text}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center justify-between text-xs text-neutral-500 font-medium">
                <span>Phase {card.number}</span>
                <span className="text-[#ff2a2a] opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* End text */}
        <div className="mt-12 text-center">
          <span className="inline-block px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-neutral-900 border border-neutral-700">
            {skillsContent.endText}
          </span>
        </div>
      </div>
    </section>
  )
}
