import Image from 'next/image'
import Link from 'next/link'
import NewsletterSignup from './NewsletterSignup'
import SurveySignup from './SurveySignup'

const navLinks = [
  { href: '/articles', label: 'Articles' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#2D2D2D' }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Image
          src="/logo-footer.png"
          alt="The Comedy Tribune"
          width={220}
          height={146}
          className="object-contain mb-10"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <NewsletterSignup dark />
          <SurveySignup dark />
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-inter text-xs text-gray-500">
            © {new Date().getFullYear()} The Comedy Tribune / Macaw Studios. All rights reserved.
          </p>
          <nav className="flex items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-inter text-xs text-gray-400 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
