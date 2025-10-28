"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Business Traveler",
    content: "Exceptional service and comfortable rooms. The staff went above and beyond to make my stay memorable.",
    rating: 5,
    image: "/professional-woman.png",
  },
  {
    name: "Michael Chen",
    role: "Family Vacation",
    content: "Perfect for families! Great amenities, friendly staff, and the food was absolutely delicious.",
    rating: 5,
    image: "/professional-man.png",
  },
  {
    name: "Emma Davis",
    role: "Solo Traveler",
    content: "Felt safe and welcomed. The location is perfect and the value for money is unbeatable.",
    rating: 5,
    image: "/smiling-woman.png",
  },
  {
    name: "James Wilson",
    role: "Corporate Event",
    content: "Hosted our company retreat here. The facilities and hospitality were outstanding.",
    rating: 5,
    image: "/man-professional.jpg",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((current + 1) % testimonials.length)
  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-16 md:py-24 bg-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Guest Reviews</h2>
          <p className="text-lg text-foreground/70">What our guests say about their experience</p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Testimonial Card */}
          <div className="bg-card border border-border rounded-lg p-8 md:p-12 shadow-sm">
            <div className="flex gap-1 mb-4">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed italic">"{testimonials[current].content}"</p>

            <div className="flex items-center gap-4">
              <img
                src={testimonials[current].image || "/placeholder.svg"}
                alt={testimonials[current].name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-bold text-foreground">{testimonials[current].name}</p>
                <p className="text-sm text-foreground/60">{testimonials[current].role}</p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-all duration-300 ease-in-out"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-all duration-300 ease-in-out"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ease-in-out ${
                  index === current ? "bg-primary w-8" : "bg-border"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
