import Image from 'next/image'
import Link from 'next/link'
import { BookOpen, ShoppingCart, ExternalLink } from 'lucide-react'
import type { Work } from '@/lib/works'

export function WorkCard({ work }: { work: Work }) {
  return (
    <div className="group bg-card-bg border border-card-border rounded-xl overflow-hidden hover:border-accent-primary/40 transition-colors">
      {/* Cover image */}
      <Link href={`/works/${work.slug}`} className="block relative aspect-[3/4] overflow-hidden">
        <Image
          src={work.coverImage}
          alt={work.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Status badge */}
        <div className="absolute top-3 right-3">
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
      </Link>

      {/* Content */}
      <div className="p-5">
        <Link href={`/works/${work.slug}`}>
          <h3
            className="text-xl font-semibold mb-1 group-hover:text-accent-primary transition-colors"
            style={{ fontFamily: 'var(--font-noto-serif)' }}
          >
            {work.title}
            {work.titleRuby && (
              <span className="text-sm text-muted ml-2 font-normal">
                {work.titleRuby}
              </span>
            )}
          </h3>
        </Link>
        {work.subtitle && (
          <p className="text-sm text-muted mb-3">{work.subtitle}</p>
        )}

        {/* Genre tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {work.genre.map(g => (
            <span
              key={g}
              className="text-xs px-2 py-0.5 rounded border border-accent-primary/30 text-accent-primary"
            >
              {g}
            </span>
          ))}
        </div>

        {/* Synopsis excerpt */}
        <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-4">
          {work.synopsis.split('\n')[0]}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-muted mb-4">
          <span className="flex items-center gap-1">
            <BookOpen size={14} />
            {work.charCount >= 10000
              ? `約${Math.round(work.charCount / 10000)}万字`
              : `約${(work.charCount / 1000).toFixed(0)}千字`}
          </span>
          {work.chapters && <span>全{work.chapters}章</span>}
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-2">
          {work.links.kdp && (
            <a
              href={work.links.kdp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white transition-colors"
            >
              <ShoppingCart size={13} />
              KDPで購入
            </a>
          )}
          {work.links.note && (
            <a
              href={work.links.note}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
            >
              <ExternalLink size={13} />
              noteで読む
            </a>
          )}
          {work.links.kakuyomu && (
            <a
              href={work.links.kakuyomu}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition-colors"
            >
              <ExternalLink size={13} />
              カクヨムで読む
            </a>
          )}
          <Link
            href={`/works/${work.slug}`}
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-card-border hover:border-accent-primary/40 text-muted hover:text-foreground transition-colors"
          >
            詳しく見る
          </Link>
        </div>
      </div>
    </div>
  )
}
