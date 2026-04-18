import { BookOpen, PenLine, ShoppingCart } from 'lucide-react'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ScrollFadeIn } from '@/components/common/ScrollFadeIn'

const links = [
  {
    label: 'note',
    description: '小説・エッセイを掲載中',
    href: 'https://note.com/',
    icon: PenLine,
    color: 'bg-emerald-600 hover:bg-emerald-500',
  },
  {
    label: 'カクヨム',
    description: 'Web小説投稿プラットフォーム',
    href: 'https://kakuyomu.jp/',
    icon: BookOpen,
    color: 'bg-sky-600 hover:bg-sky-500',
  },
  {
    label: 'Amazon Kindle',
    description: '電子書籍を販売中',
    href: 'https://www.amazon.co.jp/',
    icon: ShoppingCart,
    color: 'bg-amber-600 hover:bg-amber-500',
  },
]

export function LinksSection() {
  return (
    <section id="links" className="py-20 px-4 bg-card-bg/50">
      <div className="max-w-3xl mx-auto">
        <ScrollFadeIn>
          <SectionHeading title="リンク集" subtitle="Links" />
        </ScrollFadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {links.map(link => (
            <ScrollFadeIn key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex flex-col items-center gap-3 p-6 rounded-xl text-white ${link.color} transition-colors`}
              >
                <link.icon size={28} />
                <div className="text-center">
                  <div className="font-semibold">{link.label}</div>
                  <div className="text-xs opacity-80 mt-1">{link.description}</div>
                </div>
              </a>
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
