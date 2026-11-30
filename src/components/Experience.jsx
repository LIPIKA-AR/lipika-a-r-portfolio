import { motion } from 'framer-motion'
import { internshipsList, education } from '../data/portfolioData'

export default function Experience() {
  return (
    <section className="py-24 bg-[#0a0a0a] text-white relative border-t border-neutral-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-bold tracking-widest text-[#ff2a2a] uppercase">
            Trajectory
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
            Experience & Education
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Internship Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 rounded-2xl bg-black border border-neutral-800 hover:border-neutral-700 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold text-[#ff2a2a] uppercase tracking-wider">
                Internship
              </span>
              <span className="text-xs text-neutral-400 font-medium">
                {internshipsList[0]?.duration}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white">
              {internshipsList[0]?.role}
            </h3>
            <p className="text-sm font-semibold text-neutral-300 mt-1 mb-4">
              {internshipsList[0]?.organization}
            </p>

            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase font-bold text-neutral-500 tracking-wider mb-2">
                  Skills Gained
                </p>
                <div className="flex flex-wrap gap-2">
                  {internshipsList[0]?.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-xs text-neutral-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase font-bold text-neutral-500 tracking-wider mb-2">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {internshipsList[0]?.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded bg-[#ff2a2a]/10 border border-[#ff2a2a]/20 text-xs text-[#ff2a2a]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 rounded-2xl bg-black border border-neutral-800 hover:border-neutral-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#ff2a2a] uppercase tracking-wider">
                  Degree
                </span>
                <span className="text-xs text-neutral-400 font-medium">
                  {education.cgpa}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">
                {education.degree}
              </h3>
              <p className="text-sm font-semibold text-neutral-300 mt-1 mb-4">
                {education.institution}
              </p>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Comprehensive training in data structures, database management systems, algorithms, and software development.
              </p>
            </div>

            <div className="pt-6 border-t border-neutral-900 mt-6 flex items-center justify-between text-xs text-neutral-500">
              <span>Graduation Year</span>
              <span className="font-bold text-neutral-300">{education.graduation}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
