import { motion } from 'framer-motion'
import { softSkillsList } from '../data/portfolioData'

export default function SoftSkills() {
  return (
    <section id="soft-skills" className="py-24 bg-black text-white relative border-t border-neutral-900">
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
            Interpersonal Strengths
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
            Soft Skills & Collaboration
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mt-3">
            Core attributes that power effective teamwork, clear communication, and analytical adaptability.
          </p>
        </motion.div>

        {/* Soft Skills Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {softSkillsList.map((soft, idx) => (
            <motion.div
              key={soft.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-[#ff2a2a]/50 transition-all group"
            >
              <div className="text-3xl mb-3">{soft.icon}</div>
              <h3 className="text-base font-bold text-white group-hover:text-[#ff2a2a] transition-colors mb-2">
                {soft.name}
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {soft.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
