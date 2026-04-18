import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, BookOpen, ShoppingCart, ExternalLink } from 'lucide-react'
import { getAllWorks, getWorkBySlug } from '@/lib/works'
import { formatDate } from '@/lib/utils'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllWorks().map(work => ({ slug: work.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const work = getWorkBySlug(slug)
  if (!work) return {}

  const title = work.titleRuby
    ? `${work.title}（${work.titleRuby}）`
    : work.title

  return {
    title,
    description: work.synopsis.split('\n')[0],
    openGraph: {
      title,
      description: work.synopsis.split('\n')[0],
      images: [{ url: work.coverImage }],
    },
  }
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params
  const work = getWorkBySlug(slug)

  if (!work) notFound()

  return (
    <div className="pt-14">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link
          href="/#works"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          作品一覧に戻る
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8">
          {/* Cover */}
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden border border-card-border">
            <Image
              src={work.coverImage}
              alt={work.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Info */}
          <div>
            <div className="mb-2">
              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${
                  work.status === 'published'
                    ? 'bg-emerald-500/90 text-white'
                    : 'bg-amber-500/90 text-white'
                }`}
              >
                {work.status === 'published' ? '発売中' : '近日公開'}
              </span>
            </div>

            <h1
              className="text-3xl md:text-4xl font-bold mb-2"
              style={{ fontFamily: 'var(--font-noto-serif)' }}
            >
              {work.title}
              {work.titleRuby && (
                <span className="block text-lg text-muted font-normal mt-1">
                  {work.titleRuby}
                </span>
              )}
            </h1>

            {work.subtitle && (
              <p
                className="text-lg text-muted mb-4"
                style={{ fontFamily: 'var(--font-noto-serif)' }}
              >
                {work.subtitle}
              </p>
            )}

            {/* Genre tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {work.genre.map(g => (
                <span
                  key={g}
                  className="text-xs px-2 py-0.5 rounded border border-accent-primary/30 text-accent-primary"
                >
                  {g}
                </span>
              ))}
            </div>

            {/* Meta */}
            <div className="flex items-center gap-4 text-sm text-muted mb-6">
              <span className="flex items-center gap-1">
                <BookOpen size={16} />
                {work.charCount >= 10000
                  ? `約${Math.round(work.charCount / 10000)}万字`
                  : `約${(work.charCount / 1000).toFixed(0)}千字`}
              </span>
              {work.chapters && <span>全{work.chapters}章</span>}
              {work.publishedDate && (
                <span>{formatDate(work.publishedDate)} 発売</span>
              )}
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-3 mb-8">
              {work.links.kdp && (
                <a
                  href={work.links.kdp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium transition-colors"
                >
                  <ShoppingCart size={16} />
                  KDPで購入
                </a>
              )}
              {work.links.note && (
                <a
                  href={work.links.note}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition-colors"
                >
                  <ExternalLink size={16} />
                  noteで読む
                </a>
              )}
              {work.links.kakuyomu && (
                <a
                  href={work.links.kakuyomu}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-medium transition-colors"
                >
                  <ExternalLink size={16} />
                  カクヨムで読む
                </a>
              )}
            </div>

            {/* Synopsis */}
            <div>
              <h2
                className="text-lg font-semibold mb-3 border-b border-card-border pb-2"
                style={{ fontFamily: 'var(--font-noto-serif)' }}
              >
                あらすじ
              </h2>
              <div className="text-muted leading-relaxed whitespace-pre-line text-sm">
                {work.synopsis}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
