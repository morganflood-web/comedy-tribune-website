'use client'

import { useState, FormEvent } from 'react'

interface SurveySignupProps {
  dark?: boolean
}

export default function SurveySignup({ dark = false }: SurveySignupProps) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [status, setStatus] = useState<'idle' | 'success'>('idle')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setStatus('success')
    setEmail('')
    setName('')
  }

  const textColor = dark ? 'text-white' : 'text-[#1A1A1A]'
  const mutedColor = dark ? 'text-gray-300' : 'text-[#666666]'
  const inputBg = dark
    ? 'bg-[#3D3D3D] border-gray-600 text-white placeholder-gray-500'
    : 'bg-white border-[#E5E5E5] text-[#1A1A1A] placeholder-gray-400'

  return (
    <div className="w-full">
      <h3 className={`font-barlow text-2xl font-bold uppercase tracking-wide mb-1 ${textColor}`}>
        Comedy Surveys
      </h3>
      <p className={`font-inter text-sm mb-4 ${mutedColor}`}>
        Sign up to participate in surveys about comedy.
      </p>
      {status === 'success' ? (
        <p className="text-[#5B9BD5] font-inter text-sm font-medium">Thanks. Survey signup opens soon.</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
            autoComplete="name"
            className={`w-full px-4 py-2.5 border font-inter text-sm focus:outline-none focus:ring-2 focus:ring-[#5B9BD5] ${inputBg}`}
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            required
            autoComplete="email"
            className={`w-full px-4 py-2.5 border font-inter text-sm focus:outline-none focus:ring-2 focus:ring-[#5B9BD5] ${inputBg}`}
          />
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#5B9BD5] text-white font-inter text-sm font-medium hover:bg-[#4a89c3] transition-colors self-start"
          >
            Sign up
          </button>
        </form>
      )}
    </div>
  )
}
