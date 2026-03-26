import type { MetadataRoute } from 'next'
import { getClassTypes, getPublishedPosts } from '@/lib/db/queries'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://mytramyoga.vn'
  const locales = ['vi', 'en'] as const
  const staticPaths = ['', '/about', '/classes', '/blog', '/ytt', '/contact', '/privacy', '/terms', '/faq']

  const pages: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    staticPaths.map((path) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: path === '' ? 1 : 0.7,
    }))
  )

  const [posts, classes] = await Promise.all([getPublishedPosts(), getClassTypes()])

  const postUrls: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    posts.map((post) => ({
      url: `${baseUrl}/${locale}/blog/${post.slug}`,
      lastModified: post.published_at ? new Date(post.published_at) : new Date(post.created_at),
      changeFrequency: 'monthly',
      priority: 0.6,
    }))
  )

  const classUrls: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    classes.map((item) => ({
      url: `${baseUrl}/${locale}/classes/${item.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    }))
  )

  return [...pages, ...postUrls, ...classUrls]
}
