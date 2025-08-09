'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
import ThemeToggle from "./ThemeToggle"

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/team", label: "Our Team" },
  { href: "/book-call", label: "Book Call" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800">
      <nav className="container flex items-center justify-between py-3">
        <Link href="/" className="font-bold text-xl">GlobaMatch</Link>
        <div className="hidden md:flex items-center gap-6">
          {links.map(l=> (
            <Link key={l.href} href={l.href} className={pathname===l.href? "text-blue-600 font-semibold" : "opacity-80 hover:opacity-100"}>{l.label}</Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/book-call" className="btn btn-primary">Book a Free Consultation</Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
