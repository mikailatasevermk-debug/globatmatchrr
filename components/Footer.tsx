import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-16">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm opacity-80">© {new Date().getFullYear()} GlobaMatch — All rights reserved.</p>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/privacy" className="opacity-80 hover:opacity-100">Privacy</Link>
          <Link href="/terms" className="opacity-80 hover:opacity-100">Terms</Link>
          <span className="opacity-60">|</span>
          <button className="opacity-80 hover:opacity-100" aria-label="Language switcher">EN</button>
        </nav>
      </div>
    </footer>
  )
}
