import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { markdownToHtml } from './markdown'

export interface NewsPost {
  slug: string
  title: string
  date: string
  tags: string[]
  content: string
  contentHtml: string
}

const newsDirectory = path.join(process.cwd(), 'content/news')

export async function getAllNews(): Promise<NewsPost[]> {
  const files = fs.readdirSync(newsDirectory).filter(f => f.endsWith('.md'))
  const posts = await Promise.all(
    files.map(async file => {
      const slug = file.replace(/\.md$/, '')
      const filePath = path.join(newsDirectory, file)
      const fileContent = fs.readFileSync(filePath, 'utf8')
      const { data, content } = matter(fileContent)

      if (!data.published) return null

      const contentHtml = await markdownToHtml(content)

      return {
        slug,
        title: data.title,
        date: data.date,
        tags: data.tags || [],
        content,
        contentHtml,
      } as NewsPost
    })
  )

  return posts
    .filter((p): p is NewsPost => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export async function getNewsBySlug(slug: string): Promise<NewsPost | undefined> {
  const allNews = await getAllNews()
  return allNews.find(n => n.slug === slug)
}
