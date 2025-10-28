import { Wifi, Clock, UtensilsCrossed, Home } from "lucide-react"

const features = [
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    description: "High-speed internet available in all rooms and common areas",
  },
  {
    icon: Clock,
    title: "24/7 Service",
    description: "Round-the-clock customer support and room service",
  },
  {
    icon: UtensilsCrossed,
    title: "Delicious Food",
    description: "Gourmet meals prepared by our expert culinary team",
  },
  {
    icon: Home,
    title: "Cozy Rooms",
    description: "Comfortable and well-appointed rooms for your relaxation",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Choose Us</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Experience the perfect blend of comfort, luxury, and affordability
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out shadow-sm"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
