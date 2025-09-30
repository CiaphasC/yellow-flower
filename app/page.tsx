import Navigation from "@/components/Navigation"
import Hero from "@/components/Hero"
import MessageSection from "@/components/MessageSection"
import Footer from "@/components/Footer"
import BackgroundBlobs from "@/components/BackgroundBlobs"
import SmoothScroll from "@/components/SmoothScroll"
import ReduceMotionToggle from "@/components/ReduceMotionToggle"
import FallingPetals from "@/components/FallingPetals"
import FlowerField3DClient from "@/components/FlowerField3DClient"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <SmoothScroll />
      <BackgroundBlobs />
      <FallingPetals />
      <Navigation />
      <ReduceMotionToggle />

      {/* Hero Section with 3D Flowers */}
      <section id="hero" className="relative h-screen w-full">
        <FlowerField3DClient />
        <Hero />
      </section>

      <section id="carta" className="relative py-24 scroll-mt-24">
        <MessageSection />
      </section>

      <Footer />
    </main>
  )
}
