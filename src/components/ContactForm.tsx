'use client'

import { useState, FormEvent } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'success'>('idle')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setStatus('success')
  }

  const field =
    'w-full px-4 py-2.5 border border-[#E5E5E5] font-inter text-sm text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#5B9BD5]'

  if (status === 'success') {
    return (
      <p className="font-inter text-sm text-[#1A1A1A]">
        Thanks. We have your message — this inbox opens soon.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-first" className="block font-inter text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
            First name
          </label>
          <input id="contact-first" name="first_name" type="text" required autoComplete="given-name" className={field} />
        </div>
        <div>
          <label htmlFor="contact-last" className="block font-inter text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
            Last name
          </label>
          <input id="contact-last" name="last_name" type="text" required autoComplete="family-name" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="contact-email" className="block font-inter text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
          Email
        </label>
        <input id="contact-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="contact-message" className="block font-inter text-xs font-semibold uppercase tracking-wider text-[#666666] mb-1.5">
          Message
        </label>
        <textarea id="contact-message" name="message" required rows={6} className={`${field} resize-y`} />
      </div>
      <button
        type="submit"
        className="px-6 py-2.5 bg-[#5B9BD5] text-white font-inter text-sm font-medium hover:bg-[#4a89c3] transition-colors"
      >
        Send
      </button>
    </form>
  )
}
