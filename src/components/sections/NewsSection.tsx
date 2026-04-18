import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getAllNews } from '@/lib/news'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ScrollFadeIn } from '@/components/common/ScrollFadeIn'
import { formatDate } from '@/lib/utils'

export async function NewsSection() {
  const allNews = await getAllNews()
  const recentNews = allNews.slice(0, 3)

  return (
    <section id="news" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <ScrollFadeIn>
          <SectionHeading title="お知らせ" subtitle="News" />
        </ScrollFadeIn>
        <div className="space-y-4">
          {recentNews.map(post => (
            <ScrollFadeIn key={post.slug}>
              <Link
                href={`/news/${post.slug}`}
                className="block p-4 rounded-lg border border-card-border hover:border-accent-primary/40 bg-card-bg/50 hover:bg-card-bg transition-colors"
              >
                <div className="flex items-baseline gap-4">
                  <time className="text-xs text-muted whitespace-nowrap">
                    {formatDate(post.date)}
                  </time>
                  <div>
                    <h3 className="text-sm font-medium hover:text-accent-primary transition-colors">
                      {post.title}
                    </h3>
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
            </ScrollFadeIn>
          ))}
        </div>
        {allNews.length > 3 && (
          <div className="text-center mt-8">
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm text-accent-primary hover:underline"
            >
              すべてのお知らせを見る
              <ArrowRight size={14} />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
