import Image from 'next/image'
import { Article } from '@/lib/db'

function SocialLink({ href, label }: { href?: string | null; label: string }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-inter text-xs text-[#5B9BD5] hover:underline"
    >
      {label}
    </a>
  )
}

export default function AuthorCard({ article }: { article: Article }) {
  const name = article.author_url ? (
    <a
      href={article.author_url}
      target="_blank"
      rel="noopener noreferrer"
      className="font-inter text-sm font-semibold text-[#5B9BD5] hover:underline"
    >
      {article.author_name}
    </a>
  ) : (
    <p className="font-inter text-sm font-semibold text-[#5B9BD5]">{article.author_name}</p>
  )

  const socials = [
    { href: article.author_facebook, label: 'Facebook' },
    { href: article.author_instagram, label: 'Instagram' },
    { href: article.author_tiktok, label: 'TikTok' },
    { href: article.author_x, label: 'X' },
    { href: article.author_youtube, label: 'YouTube' },
    { href: article.author_url, label: 'Website' },
  ].filter((s) => s.href)

  return (
    <div
      className="p-6 mb-10 flex gap-4 items-start"
      style={{ backgroundColor: '#F8F8F8', border: '1px solid #E5E5E5' }}
    >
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
      <div className="min-w-0">
        {name}
        {article.author_bio && (
          <p className="font-inter text-sm text-[#666666] leading-relaxed mt-1">
            {article.author_bio}
          </p>
        )}
        {socials.length > 0 && (
          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-3">
            {socials.map((s) => (
              <SocialLink key={s.label} href={s.href} label={s.label} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
