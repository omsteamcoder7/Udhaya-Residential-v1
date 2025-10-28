export function AboutStory() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img src="/a6.webp" alt="Udhaya Exterior" className="w-full h-96 object-cover" />
          </div>

          {/* Story */}
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
            <p className="text-lg text-foreground/70 mb-4 leading-relaxed">
              Founded in 2015, Udhaya Residential  began with a simple vision: to provide exceptional hospitality
              without breaking the bank. What started as a small family-run establishment has grown into a beloved
              destination for travelers seeking comfort and authenticity.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Today, we pride ourselves on maintaining the personal touch that made us special while expanding our
              facilities and services. Every guest is treated like family, and every stay is crafted to create lasting
              memories.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
