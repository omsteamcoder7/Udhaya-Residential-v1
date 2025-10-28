import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Udhaya Residential Lodge - Comfort, Luxury & Affordable Stays",
  description:
    "Experience comfort, luxury, and affordable stays at Udhaya Residential Lodge. Book your perfect getaway today.",
  generator: "v0.app",
  keywords: "residential lodge, accommodation, luxury stays, affordable rooms",
  openGraph: {
    title: "Udhaya Residential Lodge",
    description: "Comfort, Luxury, and Affordable Stays",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} font-sans antialiased`}>{children}</body>
    </html>
  )
}
