import { createFileRoute } from '@tanstack/react-router'
import { HeroSection } from './-components/hero-section'
import { FeaturesSection } from './-components/features-section'
import { CTASection } from './-components/cta-section'
import { Footer } from './-components/footer'

export const Route = createFileRoute('/')({ component: LandingPage })

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  )
}