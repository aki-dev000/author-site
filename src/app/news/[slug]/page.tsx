import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getAllNews, getNewsBySlug } from '@/lib/news'
import { formatDate } from '@/lib/utils'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const allNews = await getAllNews()
  return allNews.map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getNewsBySlug(slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.title,
  }
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getNewsBySlug(slug)

  if (!post) notFound()

  return (
    <div className="pt-14">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          お知らせ一覧に戻る
        </Link>

        <article>
          <header className="mb-8">
            <time className="text-sm text-muted">{formatDate(post.date)}</time>
            <h1
              className="text-2xl md:text-3xl font-bold mt-2"
              style={{ fontFamily: 'var(--font-noto-serif)' }}
            >
              {post.title}
            </h1>
            <div className="flex gap-2 mt-3">
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded border border-accent-primary/30 text-accent-primary"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </header>

          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </article>
      </div>
    </div>
  )
}
