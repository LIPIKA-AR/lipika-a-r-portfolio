import { motion } from 'framer-motion'
import { heroContent, personalInfo } from '../data/portfolioData'

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-24 pb-16 flex items-center justify-center relative overflow-hidden bg-black"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#ff2a2a]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Status pill badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-800 bg-[#0a0a0a] text-xs text-neutral-400 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Available for opportunities in {personalInfo.location}</span>
        </motion.div>

        {/* Greeting & Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6"
        >
          {heroContent.greeting}{' '}
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-[#ff2a2a]">
            {heroContent.titleHighlight}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {heroContent.subtitle}
        </motion.p>

        {/* CTA Button Group */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={heroContent.ctaPrimary.href}
            className="px-7 py-3 rounded-full font-semibold text-white bg-[#ff2a2a] hover:bg-[#e02020] shadow-lg shadow-[#ff2a2a]/20 transition-all hover:scale-105"
          >
            {heroContent.ctaPrimary.text}
          </a>
          <a
            href={heroContent.ctaSecondary.href}
            className="px-7 py-3 rounded-full font-semibold text-neutral-200 bg-neutral-900 border border-neutral-700 hover:border-neutral-500 hover:text-white transition-all hover:scale-105"
          >
            {heroContent.ctaSecondary.text}
          </a>
          <a
            href={heroContent.ctaResume.href}
            target="_blank"
            rel="noreferrer"
            className="px-7 py-3 rounded-full font-semibold text-neutral-300 hover:text-white border border-transparent hover:border-neutral-700 transition-all"
          >
            {heroContent.ctaResume.text}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
