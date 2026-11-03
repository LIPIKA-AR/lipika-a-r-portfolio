import { personalInfo, heroContent, academy } from './data/portfolioData'

export default function App() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <div className="text-center space-y-4 max-w-xl">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
          {personalInfo.name}
        </h1>
        <p className="text-xl text-[#ff2a2a] font-medium">
          {personalInfo.title}
        </p>
        <p className="text-gray-300">
          {personalInfo.summary}
        </p>
        <p className="text-sm text-gray-500">
          {heroContent.subtitle}
        </p>
      </div>

      <footer className="mt-12 text-sm text-gray-500">
        Trained at{' '}
        <a
          href={academy.url}
          target="_blank"
          rel="noreferrer"
          className="text-gray-400 hover:text-[#ff2a2a] transition-colors underline"
        >
          {academy.name}
        </a>
      </footer>
    </main>
  )
}
