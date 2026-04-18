import fs from 'fs'
import path from 'path'
import yaml from 'js-yaml'

export interface Work {
  slug: string
  title: string
  titleRuby: string | null
  subtitle: string | null
  author: string
  genre: string[]
  charCount: number
  chapters: number | null
  coverImage: string
  synopsis: string
  status: 'published' | 'upcoming'
  publishedDate: string | null
  links: {
    kdp: string
    note: string
    kakuyomu: string
  }
}

const worksDirectory = path.join(process.cwd(), 'content/works')

export function getAllWorks(): Work[] {
  const files = fs.readdirSync(worksDirectory).filter(f => f.endsWith('.yaml'))
  const works = files.map(file => {
    const filePath = path.join(worksDirectory, file)
    const content = fs.readFileSync(filePath, 'utf8')
    return yaml.load(content) as Work
  })
  // published first, then by date descending
  return works.sort((a, b) => {
    if (a.status === 'published' && b.status !== 'published') return -1
    if (a.status !== 'published' && b.status === 'published') return 1
    if (a.publishedDate && b.publishedDate) {
      return b.publishedDate.localeCompare(a.publishedDate)
    }
    return 0
  })
}

export function getWorkBySlug(slug: string): Work | undefined {
  const works = getAllWorks()
  return works.find(w => w.slug === slug)
}
