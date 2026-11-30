import { technicalSkills, softSkillsList } from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0a0a0a] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#ff2a2a] uppercase">
            Technical & Professional Arsenal
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
            Skills & Expertise
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mt-3">
            A comprehensive overview of the programming languages, analytics tools, and interpersonal abilities I bring to the table.
          </p>
        </div>

        {/* Technical Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {technicalSkills.categories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-[#ff2a2a]/50 transition-all group"
            >
              <h3 className="text-lg font-bold text-white group-hover:text-[#ff2a2a] transition-colors mb-4 flex items-center justify-between">
                <span>{category.title}</span>
                <span className="w-2 h-2 rounded-full bg-[#ff2a2a]/50 group-hover:bg-[#ff2a2a]" />
              </h3>
              <ul className="space-y-2.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center text-sm text-neutral-300 group-hover:text-neutral-200"
                  >
                    <span className="text-[#ff2a2a] mr-2">›</span>
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Soft Skills Section */}
        <div>
          <h3 className="text-xl font-bold text-white text-center mb-8">
            Interpersonal & Soft Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {softSkillsList.map((soft) => (
              <div
                key={soft.name}
                className="p-6 rounded-2xl bg-black border border-neutral-800 hover:border-neutral-700 transition-all"
              >
                <div className="text-3xl mb-3">{soft.icon}</div>
                <h4 className="text-base font-bold text-white mb-2">{soft.name}</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">{soft.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
