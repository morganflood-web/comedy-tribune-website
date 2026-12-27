import Image from 'next/image'
import Link from 'next/link'
import { Article } from '@/lib/db'

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

interface HeroSectionProps {
  article: Article | null
  variant?: 'home' | 'article'
}

export default function HeroSection({ article, variant = 'home' }: HeroSectionProps) {
  const imageLeft = variant === 'article'

  if (!article) {
    return (
      <section className="border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <p className="font-inter text-xs font-medium tracking-[0.2em] uppercase text-[#5B9BD5] mb-4">
            The Comedy Tribune
          </p>
          <h1 className="font-barlow text-4xl sm:text-6xl font-extrabold italic text-[#1A1A1A] leading-[1.15] max-w-3xl">
            Serious coverage of comedy history.
          </h1>
        </div>
      </section>
    )
  }

  const text = (
    <div className={`flex flex-col justify-center px-4 sm:px-8 lg:px-12 py-10 lg:py-14 min-h-[280px] ${variant === 'home' ? 'order-2 md:order-1' : ''}`}>
      <p className="font-inter text-xs font-medium tracking-[0.22em] uppercase text-[#5B9BD5] mb-4">
        {variant === 'home' ? 'Featured' : article.author_name}
      </p>
      {variant === 'home' ? (
        <h1 className="font-barlow text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold italic text-[#1A1A1A] leading-[1.12] mb-4">
          {article.title}
        </h1>
      ) : (
        <h1 className="font-barlow text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold italic text-[#1A1A1A] leading-[1.12] mb-4">
          {article.title}
        </h1>
      )}
      {article.excerpt && (
        <p className="font-serif-body text-base sm:text-lg text-[#2D2D2D] leading-relaxed mb-6 max-w-xl">
          {article.excerpt}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="font-inter text-sm font-semibold text-[#1A1A1A]">
          {article.author_name}
        </span>
        <span className="text-[#CCCCCC]">·</span>
        <span className="font-inter text-sm text-[#666666]">
          {formatDate(article.publish_date)}
        </span>
        {variant === 'home' && (
          <Link
            href={`/articles/${article.slug}`}
            className="ml-2 inline-block px-5 py-2 bg-[#5B9BD5] text-white font-inter text-sm font-medium hover:bg-[#4a89c3] transition-colors"
          >
            Read More
          </Link>
        )}
      </div>
    </div>
  )

  const photo =
    variant === 'article' ? (
      <div className="flex items-center justify-center p-3 sm:p-4 h-full">
        <div className="relative w-[90%] aspect-square border border-[#E5E5E5]">
          {article.thumbnail ? (
            <Image
              src={article.thumbnail}
              alt={article.title}
              fill
              className="object-cover object-top"
              priority
              sizes="(max-width: 768px) 90vw, 45vw"
            />
          ) : (
            <div className="absolute inset-0 bg-[#F8F8F8]" />
          )}
        </div>
      </div>
    ) : (
      <div className="relative w-full aspect-square bg-[#2D2D2D]">
        {article.thumbnail ? (
          <Image
            src={article.thumbnail}
            alt={article.title}
            fill
            className="object-cover object-top"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="absolute inset-0 bg-[#2D2D2D]" />
        )}
      </div>
    )

  return (
    <section className="border-b border-[#E5E5E5]">
      <div className={`max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 ${variant === 'article' ? 'md:items-center' : 'md:items-stretch'}`}>
        {imageLeft ? (
          <>
            <div className="md:border-r border-[#E5E5E5]">{photo}</div>
            {text}
          </>
        ) : (
          <>
            {text}
            <div className="order-1 md:order-2 md:border-l border-[#E5E5E5]">{photo}</div>
          </>
        )}
      </div>
    </section>
  )
}
