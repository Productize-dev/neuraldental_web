import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
// import { VideoSection } from "@/components/video-section" // Oculto temporalmente hasta tener el video
import { PainPointsSection } from "@/components/pain-points-section"
import { SolutionSection } from "@/components/solution-section"
import { FunnelSection } from "@/components/funnel-section"
// import { SocialProofSection } from "@/components/social-proof-section" // Oculto temporalmente hasta tener resultados reales
import { ComparisonSection } from "@/components/comparison-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      {/* <VideoSection /> */}
      <PainPointsSection />
      <SolutionSection />
      <FunnelSection />
      {/* <SocialProofSection /> */}
      <ComparisonSection />
      <CTASection />
      <Footer />
    </main>
  )
}
