import profileImg from '../assets/about/profile.png'
import { aboutContent, personalInfo, education } from '../data/portfolioData'

export default function About() {
  return (
    <section id="about" className="py-24 bg-white text-neutral-900 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#ff2a2a] uppercase">
            Get To Know Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black mt-2">
            {aboutContent.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Profile Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-[#ff2a2a] to-orange-500 rounded-3xl blur-lg opacity-25 group-hover:opacity-40 transition duration-500" />
              <div className="relative w-72 sm:w-80 rounded-2xl bg-neutral-100 border-2 border-neutral-200 overflow-hidden flex flex-col items-center justify-center p-6 shadow-xl text-center">
                <div className="w-36 h-36 rounded-full overflow-hidden border-3 border-[#ff2a2a] mb-4 shadow-md bg-neutral-200">
                  <img
                    src={profileImg}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-black">{personalInfo.name}</h3>
                <p className="text-sm font-semibold text-[#ff2a2a] mt-1">{personalInfo.title}</p>
                <p className="text-xs text-neutral-500 mt-1">{personalInfo.location}</p>

                <div className="mt-5 pt-5 border-t border-neutral-200 w-full text-left">
                  <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Education</p>
                  <p className="text-xs font-bold text-neutral-800 mt-1">{education.degree}</p>
                  <p className="text-xs text-neutral-600">{education.institution}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bio text & core tech stack */}
          <div className="lg:col-span-7 space-y-6">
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
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-800 border border-neutral-300 hover:border-[#ff2a2a] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
