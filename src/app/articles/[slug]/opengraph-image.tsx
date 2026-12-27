import { ImageResponse } from 'next/og'
import { getArticleBySlug } from '@/lib/db'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const revalidate = 3600

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  const src = article?.thumbnail

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#1A1A1A',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
            }}
          />
        ) : (
          <div
            style={{
              display: 'flex',
              color: 'white',
              fontSize: 56,
              padding: 80,
              fontStyle: 'italic',
            }}
          >
            The Comedy Tribune
          </div>
        )}
      </div>
    ),
    { ...size }
  )
}
