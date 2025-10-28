"use client"

import { useState } from "react"

interface LodgesFilterProps {
  onFilterChange: (filters: { priceRange: string; roomType: string }) => void
}

export function LodgesFilter({ onFilterChange }: LodgesFilterProps) {
  const [priceRange, setPriceRange] = useState("all")
  const [roomType, setRoomType] = useState("all")

  const handlePriceChange = (value: string) => {
    setPriceRange(value)
    onFilterChange({ priceRange: value, roomType })
  }

  const handleRoomTypeChange = (value: string) => {
    setRoomType(value)
    onFilterChange({ priceRange, roomType: value })
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-8">
      <h3 className="text-lg font-bold text-foreground mb-4">Filter Lodges</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Price Range Filter */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Price Range</label>
          <select
            value={priceRange}
            onChange={(e) => handlePriceChange(e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Prices</option>
            <option value="budget">Budget (INR50 - INR100)</option>
            <option value="standard">Standard (INR100 - INR200)</option>
            <option value="premium">Premium (INR200+)</option>
          </select>
        </div>

        {/* Room Type Filter */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Room Type</label>
          <select
            value={roomType}
            onChange={(e) => handleRoomTypeChange(e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Types</option>
            <option value="single">Single Room</option>
            <option value="double">Double Room</option>
            <option value="suite">Suite</option>
            <option value="family">Family Room</option>
          </select>
        </div>
      </div>
    </div>
  )
}
