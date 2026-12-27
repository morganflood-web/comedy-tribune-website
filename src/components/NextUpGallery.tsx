'use client'

import { useEffect, useRef, useState } from 'react'
import { Article } from '@/lib/db'
import { ArticleCardGrid } from '@/components/ArticleCard'

interface NextUpGalleryProps {
  articles: Article[]
}

export default function NextUpGallery({ articles }: NextUpGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return

    const updateActive = () => {
      const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-next-up-card]'))
      if (cards.length === 0) return
      const scrollerLeft = el.getBoundingClientRect().left
      const padLeft = Number.parseFloat(getComputedStyle(el).paddingLeft) || 0
      let next = 0
      let best = Number.POSITIVE_INFINITY
      cards.forEach((card, index) => {
        const dist = Math.abs(card.getBoundingClientRect().left - scrollerLeft - padLeft)
        if (dist < best) {
          best = dist
          next = index
        }
      })
      setActive(next)
    }

    updateActive()
    el.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      el.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [articles.length])

  const scrollToCard = (index: number) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelectorAll<HTMLElement>('[data-next-up-card]')[index]
    if (!card) return
    const padLeft = Number.parseFloat(getComputedStyle(el).paddingLeft) || 0
    el.scrollTo({
      left: card.offsetLeft - padLeft,
      behavior: 'smooth',
    })
  }

  return (
    <>
      <div
        ref={scrollerRef}
        className="next-up-track md:hidden flex gap-2 overflow-x-auto snap-x snap-mandatory scroll-pl-4 pl-4 pr-[18vw] pb-1"
      >
        {articles.map(article => (
          <div
            key={article.id}
            data-next-up-card
            className="snap-start shrink-0 w-[82vw]"
          >
            <ArticleCardGrid article={article} tone="dark" shrinkThumb />
          </div>
        ))}
      </div>

      <div className="md:hidden flex items-center justify-center gap-2 mt-5" role="tablist" aria-label="Next Up stories">
        {articles.map((article, index) => {
          const selected = index === active
          return (
            <button
              key={article.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={`Show story ${index + 1} of ${articles.length}`}
              onClick={() => scrollToCard(index)}
              className={`h-2 w-2 rounded-full transition-colors ${
                selected ? 'bg-white' : 'bg-white/35'
              }`}
            />
          )
        })}
      </div>

      <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {articles.map(article => (
            <ArticleCardGrid key={article.id} article={article} tone="dark" />
          ))}
        </div>
      </div>
    </>
  )
}
