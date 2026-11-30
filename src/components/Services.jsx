import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion'
import { skillsContent } from '../data/portfolioData'

// Individual hanging tag card with scroll-linked active highlight
function TagCard({
  number,
  title,
  text,
  className = '',
  aosDelay = 0,
  aosType = 'fade-up',
  pathLength,
  containerRef,
}) {
  const cardRef = useRef(null)
  const [isActive, setIsActive] = useState(false)

  // Turn card red when the scroll line passes the card top
  useMotionValueEvent(pathLength, 'change', (latest) => {
    if (!cardRef.current || !containerRef.current) return
    const containerRect = containerRef.current.getBoundingClientRect()
    const cardRect = cardRef.current.getBoundingClientRect()
    const cardTopRelativeToContainer = cardRect.top - containerRect.top
    const currentLineY = latest * containerRect.height

    if (currentLineY >= cardTopRelativeToContainer + 50) {
      setIsActive(true)
    } else {
      setIsActive(false)
    }
  })

  return (
    <div
      ref={cardRef}
      data-aos={aosType}
      data-aos-delay={aosDelay}
      className={`w-72 sm:w-80 rounded-[2rem] p-2 relative md:absolute transition-colors duration-700 ${
        isActive
          ? 'bg-[#ff2a2a] shadow-[0_20px_50px_rgba(255,42,42,0.35)]'
          : 'bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]'
      } ${className}`}
    >
      {/* Top punched hole circle */}
      <div
        className={`w-4 h-4 rounded-full mx-auto mt-2 border-2 transition-colors duration-700 ${
          isActive
            ? 'bg-red-950 border-red-300'
            : 'bg-neutral-200 border-neutral-300'
        }`}
      />

      {/* Inner card panel */}
      <div
        className={`mt-8 p-8 min-h-[220px] rounded-[1.5rem] flex flex-col justify-between transition-colors duration-700 ${
          isActive
            ? 'bg-red-700/50 text-white'
            : 'bg-[#f4f4f4] text-neutral-800'
        }`}
      >
        <div>
          <span
            className={`text-4xl font-serif italic mb-4 block ${
              isActive ? 'text-white/80' : 'text-neutral-400'
            }`}
          >
            {number}
          </span>
          <h3
            className={`text-2xl font-black mb-2 tracking-tight ${
              isActive ? 'text-white' : 'text-black'
            }`}
          >
            {title}
          </h3>
        </div>
        <p
          className={`text-sm leading-relaxed ${
            isActive ? 'text-white/90' : 'text-neutral-600'
          }`}
        >
          {text}
        </p>
      </div>
    </div>
  )
}

export default function Services() {
  const containerRef = useRef(null)

  // Track vertical scroll progress inside this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })

  // Smooth out progress updates with spring physics
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  })

  // Desktop curved SVG path geometry
  const desktopPath =
    'M 650,200 C 400,300 200,400 300,600 C 400,800 750,750 700,950 C 650,1150 400,1150 300,1200'

  // Position and tilt presets for the 4 workflow cards
  const cardConfigs = [
    {
      className: 'md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6',
      aosType: 'fade-left',
      aosDelay: 100,
    },
    {
      className: 'md:top-[450px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6',
      aosType: 'fade-right',
      aosDelay: 200,
    },
    {
      className: 'md:top-[700px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3',
      aosType: 'fade-left',
      aosDelay: 300,
    },
    {
      className: 'md:top-[1050px] md:left-[15%] lg:left-[25%] -rotate-1 md:-rotate-3',
      aosType: 'fade-right',
      aosDelay: 400,
    },
  ]

  return (
    <section
      id="process"
      ref={containerRef}
      className="bg-white pt-24 pb-32 px-6 md:px-12 relative overflow-hidden [background-image:linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] [background-size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto relative md:h-[1350px]">
        {/* Header Block */}
        <div
          data-aos="fade-up"
          className="mb-12 md:mb-0 md:absolute top-10 left-0 md:w-[450px] z-20"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#ff2a2a] bg-red-50 border border-red-200 mb-4">
            {skillsContent.badge}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] text-black relative inline-block">
            {skillsContent.heading}
            {/* Hand-drawn arrow SVG */}
            <svg
              className="inline-block ml-3 w-8 h-8 text-[#ff2a2a] align-middle -rotate-12"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4 Q 10 10 15 15 M 15 15 L 10 15 M 15 15 L 15 10" />
            </svg>
          </h2>
          <p className="text-gray-600 text-base md:text-lg mt-4 leading-relaxed">
            {skillsContent.description}
          </p>
        </div>

        {/* Desktop 3-Layer Scroll-Animated SVG */}
        <svg
          className="hidden md:block absolute top-0 left-0 w-full h-[1350px] pointer-events-none z-0"
          viewBox="0 0 1000 1350"
          preserveAspectRatio="none"
        >
          {/* Layer 1: Faint background guide line */}
          <path
            d={desktopPath}
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="8 10"
            fill="none"
          />

          {/* Layer 2: Mask animated by scroll spring */}
          <mask id="path-mask">
            <motion.path
              d={desktopPath}
              stroke="white"
              strokeWidth="20"
              fill="none"
              style={{ pathLength }}
            />
          </mask>

          {/* Layer 3: Foreground black dashed path revealed by mask */}
          <path
            d={desktopPath}
            stroke="black"
            strokeWidth="2"
            strokeDasharray="8 10"
            fill="none"
            mask="url(#path-mask)"
          />
        </svg>

        {/* Mobile 3-Layer Straight Vertical SVG */}
        <svg
          className="md:hidden absolute top-0 left-1/2 -translate-x-1/2 w-4 h-full pointer-events-none z-0"
          viewBox="0 0 4 100"
          preserveAspectRatio="none"
        >
          {/* Layer 1: Guide path */}
          <path
            d="M 2,0 L 2,100"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="4 6"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />

          {/* Layer 2: Mask */}
          <mask id="path-mask-mobile">
            <motion.path
              d="M 2,0 L 2,100"
              stroke="white"
              strokeWidth="20"
              fill="none"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength }}
            />
          </mask>

          {/* Layer 3: Dashed line */}
          <path
            d="M 2,0 L 2,100"
            stroke="black"
            strokeWidth="2"
            strokeDasharray="4 6"
            fill="none"
            vectorEffect="non-scaling-stroke"
            mask="url(#path-mask-mobile)"
          />
        </svg>

        {/* Cards Container */}
        <div className="flex flex-col gap-8 md:gap-12 items-center md:block relative z-10">
          {skillsContent.cards.map((card, idx) => (
            <TagCard
              key={card.number}
              number={card.number}
              title={card.title}
              text={card.text}
              className={cardConfigs[idx]?.className}
              aosDelay={cardConfigs[idx]?.aosDelay}
              aosType={cardConfigs[idx]?.aosType}
              pathLength={pathLength}
              containerRef={containerRef}
            />
          ))}

          {/* Handwritten End Note */}
          <div className="hidden md:block absolute top-[1250px] left-[60%] font-['Caveat',cursive] text-3xl text-gray-600 rotate-6 pointer-events-none">
            {skillsContent.endText}
          </div>
        </div>
      </div>
    </section>
  )
}
