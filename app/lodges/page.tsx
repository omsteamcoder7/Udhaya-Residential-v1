import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LodgesHero } from "@/components/lodges-hero"
import { LodgesGrid } from "@/components/lodges-grid"

export const metadata = {
  title: "Our Lodges - Udhaya Residential Lodge",
  description: "Browse our collection of comfortable and affordable rooms and suites.",
}

export default function LodgesPage() {
  return (
    <>
      <Header />
      <main>
        <LodgesHero />
        <LodgesGrid />
      </main>
      <Footer />
    </>
  )
}
