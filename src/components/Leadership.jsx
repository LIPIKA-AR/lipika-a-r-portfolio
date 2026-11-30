import { leadershipList } from '../data/portfolioData'

export default function Leadership() {
  if (!leadershipList || leadershipList.length === 0) {
    return null
  }

  return (
    <section id="leadership" className="py-24 bg-black text-white relative border-t border-neutral-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#ff2a2a] uppercase">
            Initiatives
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
            Activities & Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadershipList.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-[#ff2a2a]/50 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#ff2a2a] uppercase tracking-wider">
                  {item.badge}
                </span>
                <span className="text-xs text-neutral-400 font-medium">
                  {item.role}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
