import { getRecentArticles } from '@/lib/db'
import { ArticleListItem } from '@/components/ArticleCard'

export const revalidate = 60

export default async function ArticlesPage() {
  const articles = await getRecentArticles(200)

  return (
    <div className="pt-16 sm:pt-20 min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 pb-4 border-b border-[#E5E5E5]">
          <h1 className="font-barlow text-5xl font-extrabold italic text-[#1A1A1A] mb-2">
            Articles
          </h1>
          <p className="font-inter text-sm text-[#666666]">
            Comedy history, industry analysis, and insider perspective.
          </p>
        </div>

        {articles.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-inter text-[#666666]">No articles yet.</p>
          </div>
        ) : (
          <div>
            {articles.map(article => (
              <ArticleListItem key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
