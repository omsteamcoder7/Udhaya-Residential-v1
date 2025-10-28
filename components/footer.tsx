import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">Udhaya Residental</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Experience comfort, luxury, and affordable stays at our residential lodge.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition-all duration-300 ease-in-out">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-all duration-300 ease-in-out">
                  About
                </Link>
              </li>
              <li>
                <Link href="/lodges" className="hover:text-accent transition-all duration-300 ease-in-out">
                  Lodges
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-all duration-300 ease-in-out">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@udhaya.com" className="hover:text-accent transition-all duration-300 ease-in-out">
                  info@udhaya.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+1234567890" className="hover:text-accent transition-all duration-300 ease-in-out">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-2 gap-2">
                <MapPin className="w-4 h-4" />
                <span>123 Lodge Street, City</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 ease-in-out"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 ease-in-out"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300 ease-in-out"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-primary-foreground/20 pt-8 mb-8">
          <h4 className="font-bold mb-4">Subscribe to Our Newsletter</h4>
          <form className="flex gap-2 max-w-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-lg bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all duration-300 ease-in-out font-medium"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/70">
          <p>&copy; 2025 Udhaya Residential Lodge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
