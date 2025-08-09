import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Metadata } from "next"
import { ThemeProvider } from "next-themes"

export const metadata: Metadata = {
  title: "GlobaMatch — Global B2B Matchmaking",
  description: "Helping buyers find verified suppliers, and helping suppliers reach real customers — with free expert consultation.",
  openGraph: { title: "GlobaMatch", description: "Global B2B Matchmaking with a Human Touch", url: "https://example.com", siteName: "GlobaMatch" },
  metadataBase: new URL("https://example.com")
}

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
