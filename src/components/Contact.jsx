import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { personalInfo, socialLinks, emailjsConfig } from '../data/portfolioData'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus({ state: 'loading', message: 'Sending message...' })

    // If EmailJS has default placeholder credentials, provide friendly fallback
    if (
      !emailjsConfig.serviceId ||
      emailjsConfig.serviceId === 'YOUR_EMAILJS_SERVICE_ID'
    ) {
      setTimeout(() => {
        setStatus({
          state: 'success',
          message: 'Thank you! Your message has been noted.',
        })
        setFormData({ name: '', email: '', message: '' })
      }, 700)
      return
    }

    emailjs
      .send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        emailjsConfig.publicKey,
      )
      .then(() => {
        setStatus({ state: 'success', message: 'Message sent successfully!' })
        setFormData({ name: '', email: '', message: '' })
      })
      .catch((error) => {
        console.error('EmailJS error:', error)
        setStatus({
          state: 'error',
          message: 'Failed to send message. Please contact via direct email.',
        })
      })
  }

  return (
    <section id="contact" className="py-24 bg-black text-white relative border-t border-neutral-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-[#ff2a2a] uppercase">
            Let's Connect
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
            Get In Touch
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mt-3">
            Whether you have a data analytics inquiry, an opportunity, or just want to say hi!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Information & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-neutral-800 space-y-4">
              <h3 className="text-lg font-bold text-white mb-2">Direct Contact</h3>

              <div>
                <p className="text-xs text-neutral-500 uppercase font-semibold">Email</p>
                <a
                  href={`mailto:${personalInfo.emails.primary}`}
                  className="text-sm font-medium text-neutral-200 hover:text-[#ff2a2a] transition-colors"
                >
                  {personalInfo.emails.primary}
                </a>
              </div>

              <div>
                <p className="text-xs text-neutral-500 uppercase font-semibold">Phone</p>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="text-sm font-medium text-neutral-200 hover:text-[#ff2a2a] transition-colors"
                >
                  {personalInfo.phone}
                </a>
              </div>

              <div>
                <p className="text-xs text-neutral-500 uppercase font-semibold">Location</p>
                <p className="text-sm font-medium text-neutral-200">
                  {personalInfo.location}
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-neutral-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
                Connect Online
              </h3>
              <div className="flex gap-4">
                {socialLinks.github && (
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-full text-xs font-semibold bg-neutral-900 border border-neutral-700 hover:border-[#ff2a2a] hover:text-[#ff2a2a] transition-all"
                  >
                    GitHub ↗
                  </a>
                )}
                {socialLinks.linkedin && (
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-full text-xs font-semibold bg-neutral-900 border border-neutral-700 hover:border-[#ff2a2a] hover:text-[#ff2a2a] transition-all"
                  >
                    LinkedIn ↗
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl bg-[#0a0a0a] border border-neutral-800 space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-xs font-bold uppercase text-neutral-400 mb-2">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Jane Doe"
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#ff2a2a]"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold uppercase text-neutral-400 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. jane@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#ff2a2a]"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase text-neutral-400 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-800 text-white placeholder-neutral-600 focus:outline-none focus:border-[#ff2a2a] resize-none"
                />
              </div>

              {status.message && (
                <p
                  className={`text-xs ${
                    status.state === 'error' ? 'text-red-400' : 'text-emerald-400'
                  }`}
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={status.state === 'loading'}
                className="w-full py-3.5 rounded-xl font-bold text-white bg-[#ff2a2a] hover:bg-[#e02020] transition-colors disabled:opacity-50"
              >
                {status.state === 'loading' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
