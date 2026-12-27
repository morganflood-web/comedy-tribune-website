import { notFound } from 'next/navigation'
import { getArticleBySlug, getRecentArticles } from '@/lib/db'
import { ArticleCardGrid } from '@/components/ArticleCard'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import ShareBox from '@/components/ShareBox'
import HeroSection from '@/components/HeroSection'
import AuthorCard from '@/components/AuthorCard'

export const revalidate = 60

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return { title: 'Not Found' }
  return {
    title: `${article.title} — The Comedy Tribune`,
    description: article.excerpt ?? undefined,
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  const recent = await getRecentArticles(10)
  const related = recent.filter(a => a.id !== article.id).slice(0, 4)

  return (
    <div style={{ backgroundColor: '#FFFFFF' }} className="min-h-screen">
      <HeroSection article={article} variant="article" />

      <div className="max-w-[720px] mx-auto px-4 sm:px-6 py-10">
        {article.body && (
          <div className="mb-10">
            <MarkdownRenderer
              content={article.body}
              skipSrc={article.thumbnail}
              authorName={article.author_name}
            />
          </div>
        )}

        <AuthorCard article={article} />

        <ShareBox title={article.title} slug={article.slug} />

        <div className="mb-14 py-8 border-t border-b border-[#E5E5E5] text-center">
          <p className="font-inter text-sm text-[#666666] italic">
            Comments coming soon.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section style={{ backgroundColor: '#FFFFFF' }} className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-barlow text-xs font-bold uppercase tracking-widest text-[#666666] mb-6 pb-2 border-b border-[#E5E5E5]">
              Related Stories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map(a => (
                <ArticleCardGrid key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
