import { Heart, Target, Sparkles } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Our Mission",
    description:
      "To provide world-class hospitality at affordable prices, ensuring every guest feels valued and cared for.",
  },
  {
    icon: Target,
    title: "Our Vision",
    description:
      "To become the most trusted residential lodge brand, known for exceptional service and genuine warmth.",
  },
  {
    icon: Sparkles,
    title: "Our Values",
    description:
      "Integrity, excellence, and guest satisfaction drive every decision we make. We believe in creating spaces where people feel at home.",
  },
]

export function AboutValues() {
  return (
    <section className="py-16 md:py-24 bg-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">What Drives Us</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out shadow-sm"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{value.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
