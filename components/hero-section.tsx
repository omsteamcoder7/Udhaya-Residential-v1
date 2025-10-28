import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("/luxury-hotel-room-interior.jpg")',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-balance">Welcome to Udhaya Residential </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90 text-balance">Comfort, Luxury, and Affordable Stays</p>
        <Link
          href="/lodges"
          className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent/90 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out"
        >
          Book Now
        </Link>
      </div>
    </section>
  )
}
