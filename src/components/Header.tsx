'use client'

import { useState, useEffect, FormEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import SocialLinks from './SocialLinks'

const navLinks = [
  { href: '/', label: 'Home' },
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
    const html = document.documentElement
    const previousOverflowAnchor = html.style.overflowAnchor
    // Keep scrollY stable while the sticky header changes height.
    html.style.overflowAnchor = 'none'

    const handleScroll = () => {
      const y = window.scrollY
      setScrolled((prev) => {
        if (!prev && y > 80) return true
        if (prev && y < 40) return false
        return prev
      })
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      html.style.overflowAnchor = previousOverflowAnchor
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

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
        className="w-full px-3 py-1.5 border border-[#E5E5E5] bg-white font-inter text-sm text-[#1A1A1A] placeholder:text-[#999999] focus:outline-none focus:ring-1 focus:ring-[#5B9BD5]"
      />
    </form>
  )

  const navClass =
    'font-inter text-xs font-medium tracking-[0.22em] uppercase text-[#1A1A1A] hover:text-[#5B9BD5] transition-colors duration-200'

  return (
    <header className="sticky top-0 z-50 bg-white" style={{ borderBottom: '1px solid #E5E5E5', overflowAnchor: 'none' }}>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-4 transition-[padding] duration-300 ease-in-out ${
            scrolled ? 'py-1' : 'py-3'
          }`}
        >
          <Link href="/" className="relative z-20 flex-shrink-0">
            <div
              className={`relative transition-[width,height] duration-300 ease-in-out ${
                scrolled ? 'w-[140px] h-[93px]' : 'w-[240px] h-[160px]'
              }`}
            >
              <Image
                src="/logo.png"
                alt="The Comedy Tribune"
                fill
                sizes="240px"
                className="object-contain"
                preload
              />
            </div>
          </Link>

          <div className="relative z-20 ml-auto hidden items-center gap-4 md:flex">
            {searchInput('site-search', scrolled ? 'w-28 lg:w-44 xl:w-56' : 'w-44 lg:w-56')}
            <SocialLinks variant="header" />
          </div>

          <button
            className="relative z-20 flex flex-col gap-1.5 p-2 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-gray-700 transition-transform duration-300 ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-700 transition-opacity duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-700 transition-transform duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>
        </div>

        <div
          className={`overflow-hidden border-t transition-[max-height,padding,opacity,border-color] duration-300 ease-in-out ${
            scrolled
              ? 'max-h-0 border-transparent py-0 opacity-0'
              : 'max-h-16 border-[#E5E5E5] py-2 opacity-100 max-md:max-h-0 max-md:border-transparent max-md:py-0 max-md:opacity-0'
          }`}
          aria-hidden
        >
          <div className="h-4" />
        </div>

        <nav
          className={`absolute left-1/2 z-10 hidden -translate-x-1/2 items-center justify-center transition-[top] duration-300 ease-in-out md:flex ${
            scrolled
              ? 'top-1/2 -translate-y-1/2 gap-3 lg:gap-8 xl:gap-10'
              : 'top-[calc(100%-1.125rem)] -translate-y-1/2 gap-10'
          }`}
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={navClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        {menuOpen && (
          <div className="border-t border-[#E5E5E5] bg-white py-4 md:hidden">
            {searchInput('site-search-mobile', 'px-2 mb-4')}
            <nav className="mb-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-2 font-inter text-xs font-medium tracking-[0.22em] uppercase text-[#1A1A1A] transition-colors hover:text-[#5B9BD5]"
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
