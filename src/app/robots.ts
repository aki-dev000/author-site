import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://author-site-hare-tokidoki-neko.vercel.app/sitemap.xml',
  }
}
