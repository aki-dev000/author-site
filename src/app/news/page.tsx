import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getAllNews } from '@/lib/news'
import { formatDate } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'お知らせ',
  description: 'SF作家「晴れ時々猫」からのお知らせ一覧',
}

export default async function NewsPage() {
  const allNews = await getAllNews()

  return (
    <div className="pt-14">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          トップに戻る
        </Link>

        <h1
          className="text-3xl font-bold mb-8"
          style={{ fontFamily: 'var(--font-noto-serif)' }}
        >
          お知らせ
        </h1>

        <div className="space-y-4">
          {allNews.map(post => (
            <Link
              key={post.slug}
              href={`/news/${post.slug}`}
              className="block p-4 rounded-lg border border-card-border hover:border-accent-primary/40 bg-card-bg/50 hover:bg-card-bg transition-colors"
            >
              <div className="flex items-baseline gap-4">
                <time className="text-xs text-muted whitespace-nowrap">
                  {formatDate(post.date)}
                </time>
                <div>
                  <h2 className="text-sm font-medium">{post.title}</h2>
                  <div className="flex gap-2 mt-1">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-xs text-accent-primary">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {allNews.length === 0 && (
          <p className="text-muted text-center py-12">
            お知らせはまだありません。
          </p>
        )}
      </div>
    </div>
  )
}
