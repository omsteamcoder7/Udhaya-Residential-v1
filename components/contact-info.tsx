import { Mail, Phone, MapPin, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    content: "info@udhaya.com",
    link: "mailto:info@udhaya.com",
  },
  {
    icon: Phone,
    title: "Phone",
    content: "+1 (234) 567-890",
    link: "tel:+1234567890",
  },
  {
    icon: MapPin,
    title: "Address",
    content: "123 Lodge Street, City, State 12345",
    link: "#",
  },
  {
    icon: Clock,
    title: "Hours",
    content: "24/7 Available",
    link: "#",
  },
]

export function ContactInfo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {contactInfo.map((info, index) => {
        const Icon = info.icon
        return (
          <a
            key={index}
            href={info.link}
            className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out shadow-sm"
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{info.title}</h3>
            <p className="text-foreground/70">{info.content}</p>
          </a>
        )
      })}
    </div>
  )
}
