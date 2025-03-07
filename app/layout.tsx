import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/NavBar";
import { Theme } from "@radix-ui/themes";



export const metadata: Metadata = {
  title: "TCG4Fun",
  description: "Find opponents and organize online Trading Card Game matches",
    generator: 'v0.dev'
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body >
      <Theme>
        <Navbar />
        
        <main className="min-h-screen bg-background">{children}</main>
        </Theme>
      </body>
    </html>
  )
}