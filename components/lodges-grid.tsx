"use client"

import { useState } from "react"
import { LodgeCard } from "./lodge-card"
import { LodgesFilter } from "./lodges-filter"

const lodgesData = [
  {
    id: "1",
    title: "Deluxe Single Room",
    image: "/a1.avif",
    price: 75,
    rating: 4.8,
    amenities: ["Free Wi-Fi", "Air Conditioning", '32" TV'],
    roomType: "Single Room",
    priceCategory: "budget",
  },
  {
    id: "2",
    title: "Comfort Double Room",
    image: "/a2.avif",
    price: 120,
    rating: 4.9,
    amenities: ["Free Wi-Fi", "King Bed", "Coffee Maker"],
    roomType: "Double Room",
    priceCategory: "standard",
  },
  {
    id: "3",
    title: "Premium Suite",
    image: "/a3.webp",
    price: 250,
    rating: 5.0,
    amenities: ["Free Wi-Fi", "Jacuzzi", "Mini Bar"],
    roomType: "Suite",
    priceCategory: "premium",
  },
  {
    id: "4",
    title: "Family Room",
    image: "/a4.webp",
    price: 180,
    rating: 4.7,
    amenities: ["Free Wi-Fi", "2 Bedrooms", "Living Area"],
    roomType: "Family Room",
    priceCategory: "standard",
  },
  {
    id: "5",
    title: "Budget Single",
    image: "/a5.png",
    price: 50,
    rating: 4.5,
    amenities: ["Free Wi-Fi", "Shared Bathroom", "Fan"],
    roomType: "Single Room",
    priceCategory: "budget",
  },
  {
    id: "6",
    title: "Luxury Suite Deluxe",
    image: "/a6.webp",
    price: 350,
    rating: 5.0,
    amenities: ["Free Wi-Fi", "Spa Bath", "Concierge"],
    roomType: "Suite",
    priceCategory: "premium",
  },
]

export function LodgesGrid() {
  const [filters, setFilters] = useState({ priceRange: "all", roomType: "all" })

  const filteredLodges = lodgesData.filter((lodge) => {
    const priceMatch =
      filters.priceRange === "all" ||
      (filters.priceRange === "budget" && lodge.priceCategory === "budget") ||
      (filters.priceRange === "standard" && lodge.priceCategory === "standard") ||
      (filters.priceRange === "premium" && lodge.priceCategory === "premium")

    const roomTypeMatch = filters.roomType === "all" || lodge.roomType.toLowerCase().includes(filters.roomType)

    return priceMatch && roomTypeMatch
  })

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LodgesFilter onFilterChange={setFilters} />

        {filteredLodges.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLodges.map((lodge) => (
              <LodgeCard key={lodge.id} {...lodge} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-foreground/70">No lodges found matching your filters. Please try again.</p>
          </div>
        )}
      </div>
    </section>
  )
}
