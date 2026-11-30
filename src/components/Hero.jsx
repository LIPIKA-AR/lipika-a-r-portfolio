import { motion } from 'framer-motion'
import profileImg from '../assets/about/profile.png'
import { heroContent, personalInfo } from '../data/portfolioData'

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-28 pb-16 flex items-center justify-center relative overflow-hidden bg-black"
    >
      {/* Background ambient red glow */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ff2a2a]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-[#ff2a2a]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Status pill badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-800 bg-[#0a0a0a] text-xs text-neutral-400 mb-6 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for roles in {personalInfo.location}</span>
            </motion.div>

            {/* The single, official H1 of the page */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]"
            >
              {heroContent.greeting}{' '}
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-[#ff2a2a]">
                {heroContent.titleHighlight}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg lg:text-xl text-neutral-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              {heroContent.subtitle}
            </motion.p>

            {/* CTA Buttons with hover effects */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href={heroContent.ctaPrimary.href}
                className="px-7 py-3.5 rounded-full font-semibold text-white bg-[#ff2a2a] hover:bg-[#e02020] shadow-lg shadow-[#ff2a2a]/25 transition-all hover:scale-105 active:scale-95"
              >
                {heroContent.ctaPrimary.text}
              </a>
              <a
                href={heroContent.ctaSecondary.href}
                className="px-7 py-3.5 rounded-full font-semibold text-neutral-200 bg-neutral-900 border border-neutral-700 hover:border-neutral-400 hover:text-white transition-all hover:scale-105 active:scale-95"
              >
                {heroContent.ctaSecondary.text}
              </a>
              <a
                href={heroContent.ctaResume.href}
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 rounded-full font-semibold text-neutral-300 hover:text-white border border-transparent hover:border-neutral-700 transition-all hover:bg-neutral-950"
              >
                {heroContent.ctaResume.text}
              </a>
            </motion.div>
          </div>

          {/* Right Visual Poster Column (shows whole face without cropping or zooming) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-xs sm:max-w-sm md:max-w-md aspect-[4/5] rounded-3xl p-3 bg-gradient-to-tr from-[#ff2a2a]/20 via-neutral-900/60 to-transparent border border-neutral-800 shadow-2xl flex items-center justify-center overflow-hidden group"
            >
              {/* Subtle shade gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />

              <img
                src={profileImg}
                alt={`${personalInfo.name} - ${personalInfo.title}`}
                className="w-full h-full object-contain relative z-0 drop-shadow-2xl transition-transform duration-500 group-hover:scale-102"
              />

              {/* Bottom floating badge */}
              <div className="absolute bottom-5 left-5 right-5 z-20 px-4 py-2.5 rounded-2xl bg-[#0a0a0a]/90 backdrop-blur-md border border-neutral-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white tracking-wide">{personalInfo.name}</p>
                  <p className="text-[11px] font-semibold text-[#ff2a2a]">{personalInfo.title}</p>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
