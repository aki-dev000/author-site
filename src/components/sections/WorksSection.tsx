import { getAllWorks } from '@/lib/works'
import { WorkCard } from '@/components/works/WorkCard'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ScrollFadeIn } from '@/components/common/ScrollFadeIn'

export function WorksSection() {
  const works = getAllWorks()

  return (
    <section id="works" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <ScrollFadeIn>
          <SectionHeading title="作品一覧" subtitle="Works" />
        </ScrollFadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {works.map((work, i) => (
            <ScrollFadeIn key={work.slug} className={i === 1 ? 'md:mt-8' : ''}>
              <WorkCard work={work} />
            </ScrollFadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
