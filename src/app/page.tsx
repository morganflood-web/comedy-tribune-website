import { getFeaturedArticle, getRecentArticles } from '@/lib/db'
import HeroSection from '@/components/HeroSection'
import { ArticleCardGrid, ArticleListItem } from '@/components/ArticleCard'

export const revalidate = 60

export default async function HomePage() {
  const [featured, recent] = await Promise.all([
    getFeaturedArticle(),
    getRecentArticles(16),
  ])

  const filteredRecent = recent.filter(a => !featured || a.id !== featured.id)
  const nextUpArticles = filteredRecent.slice(0, 4)
  const feedArticles = filteredRecent.slice(4)

  return (
    <div>
      <HeroSection article={featured} variant="home" />

      {nextUpArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="font-barlow text-xs font-bold uppercase tracking-widest text-[#666666] mb-6 pb-2 border-b border-[#E5E5E5]">
            Next Up
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {nextUpArticles.map(article => (
              <ArticleCardGrid key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {feedArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <h2 className="font-barlow text-xs font-bold uppercase tracking-widest text-[#666666] mb-2 pb-2 border-b border-[#E5E5E5]">
            More From The Tribune
          </h2>
          <div>
            {feedArticles.map(article => (
              <ArticleListItem key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
