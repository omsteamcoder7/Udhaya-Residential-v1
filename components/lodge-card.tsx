import Link from "next/link"
import { Star, Wifi, Tv, Coffee } from "lucide-react"

interface LodgeCardProps {
  id: string
  title: string
  image: string
  price: number
  rating: number
  amenities: string[]
  roomType: string
}

export function LodgeCard({ id, title, image, price, rating, amenities, roomType }: LodgeCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out shadow-sm">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img src={image || "/a1.svg"} alt={title} className="w-full h-full object-cover" />
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
          INR {price}/night
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="text-sm font-medium text-foreground">{rating}</span>
          </div>
        </div>

        <p className="text-sm text-foreground/60 mb-4">{roomType}</p>

        {/* Amenities */}
        <div className="flex gap-3 mb-6">
          {amenities.slice(0, 3).map((amenity, index) => {
            let Icon = Wifi
            if (amenity.includes("TV")) Icon = Tv
            if (amenity.includes("Coffee")) Icon = Coffee

            return (
              <div key={index} className="flex items-center gap-1 text-sm text-foreground/70">
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{amenity}</span>
              </div>
            )
          })}
        </div>

        {/* Button */}
        <Link
          href={`/lodges/${id}`}
          className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 ease-in-out text-center block"
        >
          Book Now
        </Link>
      </div>
    </div>
  )
}
