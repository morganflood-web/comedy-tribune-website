import { getSearchArticles } from '@/lib/db'
import { ArticleCardGrid } from '@/components/ArticleCard'
import PageHeader from '@/components/PageHeader'

export const revalidate = 0

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = '' } = await searchParams
  const query = q.trim()
  const articles = query ? await getSearchArticles(query) : []

  const lede = query
    ? articles.length
      ? `${articles.length} result${articles.length === 1 ? '' : 's'} for “${query}”`
      : `No results for “${query}”`
    : 'Search essays by title, author, or excerpt.'

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <PageHeader title="Search" lede={lede} />

        {articles.length > 0 && (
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
