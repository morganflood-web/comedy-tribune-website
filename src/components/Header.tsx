'use client'

import { useState, FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import SocialLinks from './SocialLinks'

const navLinks = [
  { href: '/articles', label: 'Articles' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const router = useRouter()

  const onSearch = (e: FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    setMenuOpen(false)
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  const searchInput = (id: string, className: string) => (
    <form onSubmit={onSearch} className={className}>
      <label htmlFor={id} className="sr-only">Search</label>
      <input
        id={id}
        type="search"
        name="q"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search"
        className="w-full px-3 py-1.5 border border-gray-600 bg-[#3A3A3A] font-inter text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#5B9BD5]"
      />
    </form>
  )

  return (
    <header
      className="sticky top-0 z-50 border-b border-gray-700"
      style={{ backgroundColor: '#2D2D2D' }}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden md:flex items-center justify-between gap-4 py-4 min-h-[88px]">
          <nav className="flex items-center gap-6 lg:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-inter text-xs font-medium tracking-[0.22em] uppercase text-gray-200 hover:text-[#5B9BD5] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <Image
              src="/logo-footer-white.png"
              alt="The Comedy Tribune"
              width={160}
              height={74}
              className="object-contain"
              priority
              unoptimized
            />
          </Link>

          <div className="flex items-center gap-4 ml-auto">
            {searchInput('site-search', 'w-44 lg:w-56')}
            <SocialLinks variant="header" />
          </div>
        </div>

        <div className="md:hidden relative flex items-center justify-end min-h-[80px] py-3">
          <Link
            href="/"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <Image
              src="/logo-footer-white.png"
              alt="The Comedy Tribune"
              width={160}
              height={74}
              className="object-contain"
              priority
              unoptimized
            />
          </Link>

          <button
            className="relative z-10 flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-gray-700 py-4" style={{ backgroundColor: '#2D2D2D' }}>
            {searchInput('site-search-mobile', 'px-2 mb-4')}
            <nav className="flex flex-col gap-4 mb-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-inter text-xs font-medium tracking-[0.22em] uppercase text-gray-200 hover:text-[#5B9BD5] transition-colors px-2"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="px-2">
              <SocialLinks variant="header" />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
