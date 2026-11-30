import { useState } from 'react'
import { motion } from 'framer-motion'
import profileImg from '../assets/about/profile.png'
import { aboutContent, personalInfo, education, socialLinks, academy } from '../data/portfolioData'

export default function About() {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <section id="about" className="py-24 bg-white text-neutral-900 relative overflow-hidden">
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
            Get To Know Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black mt-2">
            {aboutContent.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Interactive Flippable ID Badge / Visiting Card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-80 h-[480px] [perspective:1000px] cursor-pointer group"
              onClick={() => setIsFlipped(!isFlipped)}
              role="button"
              tabIndex={0}
              aria-label="Click to flip between ID badge and visiting card"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setIsFlipped(!isFlipped)
                }
              }}
            >
              {/* Card Inner with 3D Flip */}
              <div
                className={`relative w-full h-full duration-700 [transform-style:preserve-3d] transition-transform ${
                  isFlipped ? '[transform:rotateY(180deg)]' : ''
                }`}
              >
                {/* FRONT: ID BADGE */}
                <div className="absolute inset-0 w-full h-full rounded-3xl bg-neutral-100 border-2 border-neutral-300 p-6 flex flex-col items-center justify-between shadow-2xl [backface-visibility:hidden]">
                  {/* Lanyard Clip Slot */}
                  <div className="w-16 h-3 rounded-full bg-neutral-300 border border-neutral-400 mx-auto" />

                  {/* Profile Picture in circular frame */}
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#ff2a2a] shadow-md bg-neutral-200 mt-2">
                    <img
                      src={profileImg}
                      alt="Lipika A R — Data Analyst, TAP Academy student"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.src = '/profile.png'
                      }}
                    />
                  </div>

                  {/* Name and Designation */}
                  <div className="text-center mt-2">
                    <h3 className="text-xl font-bold text-black">{personalInfo.name}</h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#ff2a2a] mt-0.5">
                      {personalInfo.title}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">{education.institution}</p>
                  </div>

                  {/* Badge Metadata & Barcode */}
                  <div className="w-full pt-4 border-t border-neutral-200 text-center">
                    <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono mb-2">
                      <span>ID: 1NH22IS078</span>
                      <span>2022-2026</span>
                    </div>
                    {/* Simulated barcode */}
                    <div className="h-6 w-full bg-neutral-800 rounded flex items-center justify-center text-[10px] tracking-[6px] text-white font-mono uppercase">
                      ||| | |||| | ||
                    </div>
                  </div>

                  {/* Flip Hint */}
                  <div className="text-[11px] font-semibold text-neutral-500 flex items-center gap-1 group-hover:text-[#ff2a2a] transition-colors">
                    <span>Click to flip to Visiting Card</span>
                    <span>🔄</span>
                  </div>
                </div>

                {/* BACK: VISITING CARD */}
                <div className="absolute inset-0 w-full h-full rounded-3xl bg-[#0a0a0a] border-2 border-[#ff2a2a] p-7 flex flex-col justify-between text-white shadow-2xl [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#ff2a2a]">
                        Visiting Card
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#ff2a2a] animate-pulse" />
                    </div>

                    <h3 className="text-2xl font-black text-white mt-4">{personalInfo.name}</h3>
                    <p className="text-xs font-bold text-[#ff2a2a] uppercase tracking-wider mt-0.5">
                      {personalInfo.title}
                    </p>
                    <p className="text-xs text-neutral-400 mt-1">{personalInfo.location}</p>
                  </div>

                  {/* Contact particulars */}
                  <div className="space-y-3 text-xs text-neutral-300">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-neutral-500">Email</p>
                      <p className="font-mono text-neutral-200">{personalInfo.emails.primary}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-neutral-500">Phone</p>
                      <p className="font-mono text-neutral-200">{personalInfo.phone}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-neutral-500">Profiles</p>
                      <div className="flex gap-3 mt-1">
                        {socialLinks.github && (
                          <span className="text-xs text-[#ff2a2a]">GitHub ↗</span>
                        )}
                        {socialLinks.linkedin && (
                          <span className="text-xs text-[#ff2a2a]">LinkedIn ↗</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Academy Credit & Flip Back Hint */}
                  <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400">
                    <span>Trained at {academy.name}</span>
                    <span className="text-neutral-400 group-hover:text-[#ff2a2a] font-semibold transition-colors">
                      Flip back 🔄
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Bio & Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <div
              className="text-base sm:text-lg text-neutral-700 leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
            />

            {/* Core Tech Stack Badges */}
            <div className="pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                Core Focus & Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {aboutContent.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-800 border border-neutral-300 hover:border-[#ff2a2a] hover:text-[#ff2a2a] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
