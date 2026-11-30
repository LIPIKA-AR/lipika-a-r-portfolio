import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { emailjsConfig, personalInfo, socialLinks } from '../data/portfolioData'

export default function Contact() {
  const ref = useRef(null)
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'success' | 'error'

  // Parallax scroll effect for giant background "Contact" word
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '30%'])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return

    setStatus('sending')

    const form = formRef.current
    const firstName = form?.querySelector('#firstName')?.value?.trim() || ''
    const lastName = form?.querySelector('#lastName')?.value?.trim() || ''
    const email = form?.querySelector('#email')?.value?.trim() || ''
    const message = form?.querySelector('#message')?.value?.trim() || ''

    // Validate required fields
    if (!firstName || !email || !message) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
      return
    }

    const { serviceId, templateId, publicKey } = emailjsConfig || {}
    const isConfigured = Boolean(
      serviceId &&
        templateId &&
        publicKey &&
        serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
        templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
        publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY',
    )

    if (!isConfigured) {
      // Fallback: Open pre-composed email in mail client
      window.open(
        `mailto:${personalInfo.emails.primary}?subject=Portfolio Contact from ${firstName} ${lastName}&body=${encodeURIComponent(
          `From: ${firstName} ${lastName}\nEmail: ${email}\n\n${message}`,
        )}`,
        '_blank',
      )
      setStatus('success')
      formRef.current?.reset()
      setTimeout(() => setStatus('idle'), 3000)
      return
    }

    // Configured: Send using EmailJS
    try {
      const emailjs = await import('@emailjs/browser')
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      setStatus('success')
      formRef.current?.reset()
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section
      ref={ref}
      id="contact"
      className="bg-[#0a0a0a] w-full min-h-screen relative overflow-hidden flex items-end pt-32 border-t border-gray-900"
    >
      {/* Background Giant "Contact" Parallax Word */}
      <motion.div
        style={{ y }}
        className="absolute pointer-events-none z-0 left-0 right-0 top-10 flex justify-center"
      >
        <div
          className="text-[25vw] leading-[0.75] font-black uppercase tracking-tighter select-none scale-y-[1.6] origin-top text-neutral-800/40"
          style={{ fontFamily: "'Impact', 'Arial Black', sans-serif" }}
        >
          Contact
        </div>
      </motion.div>

      {/* Front Red Card aligned to the right */}
      <div
        data-aos="fade-up"
        className="bg-[#ff2a2a] w-full md:w-[85%] lg:w-[75%] p-8 md:p-16 ml-auto relative z-10 rounded-tl-3xl shadow-2xl"
      >
        {/* Header Row */}
        <div className="flex items-center justify-between pb-8 border-b border-white/20">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-white/90">
            Reach Me
          </span>
          {socialLinks.instagram ? (
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-1.5 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#ff2a2a] text-xs font-bold uppercase tracking-wider transition-colors"
            >
              DM on Instagram
            </a>
          ) : (
            <a
              href={`mailto:${personalInfo.emails.primary}`}
              className="px-4 py-1.5 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#ff2a2a] text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Email Directly
            </a>
          )}
        </div>

        {/* Contact Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex flex-col gap-12 mt-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Inputs */}
            <div className="space-y-8">
              <div>
                <input
                  id="firstName"
                  name="first_name"
                  type="text"
                  required
                  placeholder="First Name *"
                  className="bg-transparent border-b border-white/40 pb-3 text-lg placeholder-white focus:border-white focus:outline-none text-white w-full"
                />
              </div>
              <div>
                <input
                  id="lastName"
                  name="last_name"
                  type="text"
                  placeholder="Last Name"
                  className="bg-transparent border-b border-white/40 pb-3 text-lg placeholder-white focus:border-white focus:outline-none text-white w-full"
                />
              </div>
              <div>
                <input
                  id="email"
                  name="user_email"
                  type="email"
                  required
                  placeholder="Email Address *"
                  className="bg-transparent border-b border-white/40 pb-3 text-lg placeholder-white focus:border-white focus:outline-none text-white w-full"
                />
              </div>
            </div>

            {/* Right Textarea */}
            <div className="h-full flex flex-col">
              <textarea
                id="message"
                name="message"
                required
                placeholder="Write your message here *"
                className="bg-transparent border-b border-white/40 pb-3 text-lg placeholder-white focus:border-white focus:outline-none text-white w-full flex-1 resize-none min-h-[120px]"
              />
            </div>
          </div>

          {/* Bottom Section */}
          <div className="pt-4 border-t border-white/20 space-y-6">
            <label className="flex items-start sm:items-center gap-3 text-xs text-white/90 cursor-pointer">
              <input
                type="checkbox"
                required
                className="w-4 h-4 rounded mt-0.5 sm:mt-0 accent-black cursor-pointer"
              />
              <span>
                I consent to having this website store my submitted information so they can respond to my inquiry.
              </span>
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/80">
              <p className="max-w-md">
                Your message will be sent directly to my inbox. I typically respond within 24-48 hours.
              </p>
              <a
                href={`mailto:${personalInfo.emails.primary}`}
                className="underline hover:text-black transition-colors font-medium"
              >
                Urgent? Email directly: {personalInfo.emails.primary}
              </a>
            </div>

            {/* Action Submit Button with animated status states */}
            <div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className={`px-8 py-3.5 rounded-full border text-sm font-bold uppercase tracking-wider transition-all duration-300 inline-flex items-center gap-3 ${
                  status === 'sending'
                    ? 'bg-neutral-800/80 border-neutral-700 text-neutral-300 cursor-not-allowed'
                    : status === 'success'
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg'
                    : status === 'error'
                    ? 'bg-red-950 border-red-800 text-red-200'
                    : 'border-white text-white hover:bg-white hover:text-[#ff2a2a] group'
                }`}
              >
                {status === 'sending' && (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                    <span>Sending...</span>
                  </>
                )}
                {status === 'success' && <span>Sent Successfully ✓</span>}
                {status === 'error' && <span>Failed — Try Again</span>}
                {status === 'idle' && (
                  <>
                    <span>Send Message</span>
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
