import { Hero } from '@/components/hero'
import { Navigation } from '@/components/navigation'
import { Introduction } from '@/components/introduction'
import { SaintSection } from '@/components/saint-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Introduction />
      <SaintSection />
      <Footer />
    </main>
  )
}
