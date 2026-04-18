import { SectionHeading } from '@/components/common/SectionHeading'
import { ScrollFadeIn } from '@/components/common/ScrollFadeIn'

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 bg-card-bg/50">
      <div className="max-w-3xl mx-auto">
        <ScrollFadeIn>
          <SectionHeading title="著者について" subtitle="About" />
        </ScrollFadeIn>
        <ScrollFadeIn>
          <div className="text-center space-y-6">
            <div
              className="text-3xl font-semibold tracking-wider"
              style={{ fontFamily: 'var(--font-noto-serif)' }}
            >
              晴れ時々猫
            </div>
            <div className="space-y-4 text-muted leading-relaxed text-sm md:text-base">
              <p>
                SF作家。意識・生命倫理・不死をテーマに、
                科学的知見と哲学が交差する物語を描く。
              </p>
              <p>
                デビュー作『涅槃機械（ニルヴァーナ・マシン）』はマインドアップロード技術が普及した
                2045年の世界を舞台に、意識のコピーと自己同一性の問題に切り込んだ。
              </p>
              <p>
                「死」と「生」の境界線を問い続けることで、
                読者とともに人間存在の本質を探求している。
              </p>
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  )
}
