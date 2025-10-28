import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact-hero"
import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"
import { ContactMap } from "@/components/contact-map"

export const metadata = {
  title: "Contact Us - Udhaya Residential Lodge",
  description: "Get in touch with Udhaya Residential Lodge. We're here to help with your inquiries.",
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactHero />

        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              {/* Form */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Send us a Message</h2>
                <ContactForm />
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Contact Information</h2>
                <ContactInfo />
              </div>
            </div>

            {/* Map */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Find Us</h2>
              <ContactMap />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
