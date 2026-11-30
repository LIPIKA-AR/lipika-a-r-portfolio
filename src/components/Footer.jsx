import { personalInfo, footerContent, academy } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="py-12 bg-black border-t border-neutral-900 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-neutral-900">
          {/* Brand */}
          <div className="text-center md:text-left">
            <span className="text-xl font-bold tracking-tight text-white">
              {personalInfo.brandName}
              <span className="text-[#ff2a2a]">.</span>
            </span>
            <p className="text-xs text-neutral-500 mt-1">
              {footerContent.taglines.join(' · ')}
            </p>
          </div>

          {/* Quick anchor links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
            <a href="#home" className="hover:text-[#ff2a2a] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#ff2a2a] transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-[#ff2a2a] transition-colors">
              Skills
            </a>
            <a href="#process" className="hover:text-[#ff2a2a] transition-colors">
              Process
            </a>
            <a href="#projects" className="hover:text-[#ff2a2a] transition-colors">
              Projects
            </a>
            <a href="#contact" className="hover:text-[#ff2a2a] transition-colors">
              Contact
            </a>
          </div>
        </div>

        {/* Bottom Credits and Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>{footerContent.copyright}</p>

          <p>
            Trained at{' '}
            <a
              href={academy.url}
              target="_blank"
              rel="noreferrer"
              className="text-neutral-400 hover:text-[#ff2a2a] underline transition-colors font-medium"
            >
              {academy.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
