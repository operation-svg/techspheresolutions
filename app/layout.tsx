import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TechSphere Solutions | Custom Software Development Company",
  description:
    "TechSphere Solutions builds custom web, mobile, and AI software for businesses worldwide. 200+ projects delivered | 98% client satisfaction | Get free consultation.",
  keywords: [
    "software development",
    "web development",
    "mobile apps",
    "AI solutions",
    "custom software",
    "SaaS development",
    "cloud solutions",
    "DevOps",
  ],
  authors: [{ name: "TechSphere Solutions" }],
  creator: "TechSphere Solutions",
  publisher: "TechSphere Solutions",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://techspheresolutions.net",
    siteName: "TechSphere Solutions",
    title: "TechSphere Solutions | Custom Software Development Company",
    description: "We turn ambitious ideas into market-leading products. Trusted by 200+ companies across 50 countries.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TechSphere Solutions - Custom Software Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechSphere Solutions | Custom Software Development Company",
    description: "We turn ambitious ideas into market-leading products. Trusted by 200+ companies across 50 countries.",
    images: ["/og-image.jpg"],
    creator: "@techsphere",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
