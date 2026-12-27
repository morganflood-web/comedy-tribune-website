export const TCT_SOCIALS = [
  {
    label: 'X',
    href: 'https://x.com/comedy_tribune',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.391 6.231H2.75l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/thecomedytribune/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-current">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/thecomedytribune/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-current">
        <path d="M13.5 21v-7.2h2.42l.36-2.8H13.5V9.22c0-.81.22-1.36 1.39-1.36H16.4V5.36C16.07 5.32 15.07 5.23 13.9 5.23c-2.43 0-4.1 1.48-4.1 4.21v2.56H7.5v2.8h2.3V21h3.7z" />
      </svg>
    ),
  },
] as const

interface SocialLinksProps {
  variant?: 'header' | 'footer'
}

export default function SocialLinks({ variant = 'header' }: SocialLinksProps) {
  const color =
    variant === 'footer' || variant === 'header'
      ? 'text-gray-400 hover:text-white'
      : 'text-gray-400 hover:text-white'

  return (
    <div className="flex items-center gap-3">
      {TCT_SOCIALS.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          className={`${color} transition-colors`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  )
}
