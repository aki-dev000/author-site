import type { MetadataRoute } from 'next'
import { getAllWorks } from '@/lib/works'
import { getAllNews } from '@/lib/news'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://author-site-hare-tokidoki-neko.vercel.app'
  const works = getAllWorks()
  const news = await getAllNews()

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/news`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    ...works.map(work => ({
      url: `${baseUrl}/works/${work.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...news.map(post => ({
      url: `${baseUrl}/news/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ]
}
