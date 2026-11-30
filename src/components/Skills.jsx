import { motion } from 'framer-motion'
import { technicalSkills } from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0a0a0a] text-white relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-bold tracking-widest text-[#ff2a2a] uppercase">
            Technical Arsenal
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
            Technical Skills
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mt-3">
            A comprehensive overview of programming languages, analytics methodologies, and modern developer tools.
          </p>
        </motion.div>

        {/* Technical Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technicalSkills.categories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-[#ff2a2a]/50 transition-all group"
            >
              <h3 className="text-lg font-bold text-white group-hover:text-[#ff2a2a] transition-colors mb-4 flex items-center justify-between">
                <span>{category.title}</span>
                <span className="w-2 h-2 rounded-full bg-[#ff2a2a]/50 group-hover:bg-[#ff2a2a] transition-colors" />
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
