'use server'

import { sql } from '@vercel/postgres'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createArticle(formData: FormData) {
  const title = formData.get('title') as string
  const slug = formData.get('slug') as string
  const author_name = formData.get('author_name') as string
  const author_bio = formData.get('author_bio') as string
  const author_headshot = formData.get('author_headshot') as string
  const author_url = ((formData.get('author_url') as string) || '').trim()
  const author_facebook = ((formData.get('author_facebook') as string) || '').trim()
  const author_instagram = ((formData.get('author_instagram') as string) || '').trim()
  const author_tiktok = ((formData.get('author_tiktok') as string) || '').trim()
  const author_x = ((formData.get('author_x') as string) || '').trim()
  const author_youtube = ((formData.get('author_youtube') as string) || '').trim()
  const category = formData.get('category') as string
  const thumbnail = formData.get('thumbnail') as string
  const excerpt = formData.get('excerpt') as string
  const body = formData.get('body') as string
  const published = formData.get('published') === 'on'
  const featured = formData.get('featured') === 'on'

  await sql`
    INSERT INTO articles (
      title, slug, author_name, author_bio, author_headshot,
      category, thumbnail, excerpt, body, published, featured
    )
    VALUES (
      ${title}, ${slug}, ${author_name}, ${author_bio || null}, ${author_headshot || null},
      ${category}, ${thumbnail || null}, ${excerpt || null}, ${body || null}, ${published}, ${featured}
    )
  `
  try {
    await sql`
      UPDATE articles
      SET author_url = ${author_url || null}, author_facebook = ${author_facebook || null},
          author_instagram = ${author_instagram || null}, author_tiktok = ${author_tiktok || null},
          author_x = ${author_x || null}, author_youtube = ${author_youtube || null}
      WHERE slug = ${slug}
    `
  } catch {
    // author social columns may not exist until migrate.sh is run
  }

  revalidatePath('/')
  revalidatePath('/articles')
  redirect('/admin/articles')
}

export async function updateArticle(formData: FormData) {
  const id = parseInt(formData.get('id') as string, 10)
  const title = formData.get('title') as string
  const slug = formData.get('slug') as string
  const author_name = formData.get('author_name') as string
  const author_bio = formData.get('author_bio') as string
  const author_headshot = formData.get('author_headshot') as string
  const author_url = ((formData.get('author_url') as string) || '').trim()
  const author_facebook = ((formData.get('author_facebook') as string) || '').trim()
  const author_instagram = ((formData.get('author_instagram') as string) || '').trim()
  const author_tiktok = ((formData.get('author_tiktok') as string) || '').trim()
  const author_x = ((formData.get('author_x') as string) || '').trim()
  const author_youtube = ((formData.get('author_youtube') as string) || '').trim()
  const category = formData.get('category') as string
  const thumbnail = formData.get('thumbnail') as string
  const excerpt = formData.get('excerpt') as string
  const body = formData.get('body') as string
  const published = formData.get('published') === 'on'
  const featured = formData.get('featured') === 'on'
  const publish_date = ((formData.get('publish_date') as string) || '').trim()

  await sql`
    UPDATE articles
    SET title = ${title}, slug = ${slug}, author_name = ${author_name},
        author_bio = ${author_bio || null}, author_headshot = ${author_headshot || null},
        category = ${category}, thumbnail = ${thumbnail || null},
        excerpt = ${excerpt || null}, body = ${body || null},
        published = ${published}, featured = ${featured},
        publish_date = COALESCE(NULLIF(${publish_date}, '')::timestamptz, publish_date)
    WHERE id = ${id}
  `
  try {
    await sql`
      UPDATE articles
      SET author_url = ${author_url || null}, author_facebook = ${author_facebook || null},
          author_instagram = ${author_instagram || null}, author_tiktok = ${author_tiktok || null},
          author_x = ${author_x || null}, author_youtube = ${author_youtube || null}
      WHERE id = ${id}
    `
  } catch {
    // author social columns may not exist until migrate.sh is run
  }

  revalidatePath('/')
  revalidatePath('/articles')
  revalidatePath(`/articles/${slug}`)
  redirect('/admin/articles')
}

export async function deleteArticle(id: number) {
  await sql`DELETE FROM articles WHERE id = ${id}`
  revalidatePath('/')
  revalidatePath('/articles')
}

export async function toggleArticlePublished(id: number, published: boolean) {
  await sql`UPDATE articles SET published = ${published} WHERE id = ${id}`
  revalidatePath('/')
  revalidatePath('/articles')
}

export async function toggleArticleFeatured(id: number, featured: boolean) {
  if (featured) {
    // Unfeature all others first
    await sql`UPDATE articles SET featured = false`
  }
  await sql`UPDATE articles SET featured = ${featured} WHERE id = ${id}`
  revalidatePath('/')
}
