import { HeroSection } from '@/components/sections/HeroSection'
import { WorksSection } from '@/components/sections/WorksSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { NewsSection } from '@/components/sections/NewsSection'
import { LinksSection } from '@/components/sections/LinksSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <WorksSection />
      <AboutSection />
      <NewsSection />
      <LinksSection />
    </>
  )
}
