import { motion } from 'framer-motion'
import { projects } from '../data/portfolioData'

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white text-neutral-900 relative">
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
            Featured Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black mt-2">
            Selected Projects
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 mt-3">
            Real-world platforms and analytical solutions built to solve practical challenges.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-2xl border p-8 flex flex-col justify-between transition-all hover:shadow-xl ${
                project.isFlagship
                  ? 'bg-neutral-50 border-[#ff2a2a]/30 ring-1 ring-[#ff2a2a]/20'
                  : 'bg-white border-neutral-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-neutral-400">
                    {project.number}
                  </span>
                  {project.badge && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#ff2a2a]/10 text-[#ff2a2a] border border-[#ff2a2a]/20">
                      {project.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-black mb-3">
                  {project.title}
                </h3>
                <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-md text-xs font-medium bg-neutral-200/70 text-neutral-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="flex items-center gap-4 pt-4 border-t border-neutral-200">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View GitHub repository for ${project.title}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-black hover:bg-neutral-800 transition-colors"
                  >
                    <span>View GitHub</span>
                    <span>↗</span>
                  </a>
                )}

                {project.links.demo ? (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open live demo for ${project.title}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-neutral-800 bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 transition-colors"
                  >
                    <span>Live Demo</span>
                    <span>↗</span>
                  </a>
                ) : (
                  <span className="text-xs font-medium text-neutral-500 italic">
                    Demo Coming Soon
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
