'use client'

import { useState, useEffect, FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const navLinks = [
  { href: '/articles', label: 'Articles' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const onSearch = (e: FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    setMenuOpen(false)
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="sticky top-0 z-50 bg-white" style={{ borderBottom: '1px solid #E5E5E5' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'py-2' : 'py-4'
          }`}
        >
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.png"
              alt="The Comedy Tribune"
              width={scrolled ? 160 : 200}
              height={scrolled ? 48 : 60}
              className="transition-all duration-300 object-contain"
              priority
            />
          </Link>

          <form onSubmit={onSearch} className="hidden md:flex items-center flex-1 max-w-xs ml-auto mr-2">
            <label htmlFor="site-search" className="sr-only">Search</label>
            <input
              id="site-search"
              type="search"
              name="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-full px-3 py-1.5 border border-[#E5E5E5] font-inter text-sm text-[#1A1A1A] placeholder-[#999999] focus:outline-none focus:ring-1 focus:ring-[#5B9BD5]"
            />
          </form>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-700 transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>

        <nav className="hidden md:flex items-center justify-center gap-10 border-t border-[#E5E5E5] py-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-inter text-xs font-medium tracking-[0.22em] uppercase text-[#1A1A1A] hover:text-[#5B9BD5] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <form onSubmit={onSearch} className="px-2 mb-4">
              <label htmlFor="site-search-mobile" className="sr-only">Search</label>
              <input
                id="site-search-mobile"
                type="search"
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                className="w-full px-3 py-2 border border-[#E5E5E5] font-inter text-sm text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#5B9BD5]"
              />
            </form>
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-inter text-xs font-medium tracking-[0.22em] uppercase text-[#1A1A1A] hover:text-[#5B9BD5] transition-colors px-2"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
