import type { ReactElement, ReactNode } from 'react'
import Image from 'next/image'
import { Article } from '@/lib/db'

function isEmailValue(value: string) {
  const trimmed = value.trim()
  return /^mailto:/i.test(trimmed) || (/@/.test(trimmed) && !/^https?:\/\//i.test(trimmed))
}

function socialHref(value?: string | null) {
  if (!value) return null
  const trimmed = value.trim()
  if (!trimmed || isEmailValue(trimmed)) return null
  return trimmed
}

const iconClass = 'w-4 h-4 fill-current'

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.391 6.231H2.75l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass}>
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass}>
      <path d="M13.5 21v-7.2h2.42l.36-2.8H13.5V9.22c0-.81.22-1.36 1.39-1.36H16.4V5.36C16.07 5.32 15.07 5.23 13.9 5.23c-2.43 0-4.1 1.48-4.1 4.21v2.56H7.5v2.8h2.3V21h3.7z" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.16 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1.01-.15z" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass}>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.93 9h-2.95a15.7 15.7 0 0 0-1.38-5.05A8.03 8.03 0 0 1 18.93 11zM12 4.07c.83 1.2 1.48 2.85 1.82 4.93h-3.64C10.52 6.92 11.17 5.27 12 4.07zM4.07 13h2.95c.16 1.86.66 3.58 1.38 5.05A8.03 8.03 0 0 1 4.07 13zm2.95-2H4.07a8.03 8.03 0 0 1 4.33-5.05A15.7 15.7 0 0 0 7.02 11zM12 19.93c-.83-1.2-1.48-2.85-1.82-4.93h3.64c-.34 2.08-.99 3.73-1.82 4.93zM14.2 13H9.8a13.9 13.9 0 0 1 0-2h4.4a13.9 13.9 0 0 1 0 2zm1.4 5.05c.72-1.47 1.22-3.19 1.38-5.05h2.95a8.03 8.03 0 0 1-4.33 5.05zM16.98 11a15.7 15.7 0 0 0-1.38-5.05A8.03 8.03 0 0 1 19.93 11h-2.95z" />
    </svg>
  )
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-[#1A1A1A] hover:text-[#5B9BD5] transition-colors"
    >
      {children}
    </a>
  )
}

export default function AuthorCard({ article }: { article: Article }) {
  const socials = [
    { href: socialHref(article.author_x), label: 'X', icon: <XIcon /> },
    { href: socialHref(article.author_instagram), label: 'Instagram', icon: <InstagramIcon /> },
    { href: socialHref(article.author_facebook), label: 'Facebook', icon: <FacebookIcon /> },
    { href: socialHref(article.author_tiktok), label: 'TikTok', icon: <TikTokIcon /> },
    { href: socialHref(article.author_youtube), label: 'YouTube', icon: <YouTubeIcon /> },
    { href: socialHref(article.author_url), label: 'Website', icon: <GlobeIcon /> },
  ].filter((s): s is { href: string; label: string; icon: ReactElement } => Boolean(s.href))

  return (
    <div
      className="p-6 mb-10"
      style={{ backgroundColor: '#F8F8F8', border: '1px solid #E5E5E5' }}
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {article.author_headshot && (
          <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={article.author_headshot}
              alt={article.author_name}
              fill
              className="object-cover object-top"
              sizes="64px"
            />
          </div>
        )}
        <p className="font-inter text-sm font-semibold text-[#5B9BD5]">{article.author_name}</p>
        {socials.length > 0 && (
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <SocialIcon key={s.label} href={s.href} label={s.label}>
                {s.icon}
              </SocialIcon>
            ))}
          </div>
        )}
      </div>
      {article.author_bio && (
        <p className="font-inter text-sm text-[#666666] leading-relaxed mt-3">
          {article.author_bio}
        </p>
      )}
    </div>
  )
}
