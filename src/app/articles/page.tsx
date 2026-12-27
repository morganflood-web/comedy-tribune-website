import { getRecentArticles } from '@/lib/db'
import { ArticleCardGrid } from '@/components/ArticleCard'
import PageHeader from '@/components/PageHeader'

export const revalidate = 60

export default async function ArticlesPage() {
  const articles = await getRecentArticles(200)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <PageHeader
          title="Articles"
          lede="Comedy history, industry analysis, and insider perspective."
        />

        {articles.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-inter text-[#666666]">No articles yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {articles.map(article => (
              <ArticleCardGrid key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
