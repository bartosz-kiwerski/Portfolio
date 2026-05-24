import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Bartosz Kiwerski — Senior Software Developer",
  description:
    "Senior Software Developer at EG A/S specializing in scalable enterprise platforms, cloud-native applications, and modern web systems.",
  generator: "Next.js",
  icons: "/logo.png",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

