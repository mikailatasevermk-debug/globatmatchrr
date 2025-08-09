import Link from "next/link"
import LeadModal from "@/components/LeadModal"
import TrustBar from "@/components/TrustBar"
import StarRating from "@/components/StarRating"
import FAQ from "@/components/FAQ"
import { testimonials } from "@/lib/data"

export default function HomePage(){
  return (
    <>
      <section className="section container grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="h1">Global B2B Matchmaking with a Human Touch</h1>
          <p className="lead mt-4">Helping buyers find verified suppliers, and helping suppliers reach real customers — with free expert consultation.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/book-call" className="btn btn-primary">Book a Free Consultation</Link>
            <Link href="/services" className="btn btn-secondary">See Our Services</Link>
          </div>
          <TrustBar />
        </div>
        <div className="relative">
          <div className="card p-8 text-center">
            <div className="text-7xl">🌐</div>
            <p className="mt-2">We connect the dots worldwide.</p>
          </div>
        </div>
      </section>

      <section className="section container grid md:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-lg">You tell us what you need</h3>
          <p className="mt-2 text-sm">We offer a free 30-minute call to understand your product, industry, and market.</p>
          <div className="mt-4"><LeadModal /></div>
        </div>
        <div className="card p-6">
          <h3 className="font-semibold text-lg">We do the research, verification, and matching</h3>
          <p className="mt-2 text-sm">Our team researches, verifies, and identifies the best-fit buyers or suppliers based on your criteria.</p>
        </div>
        <div className="card p-6">
          <h3 className="font-semibold text-lg">You get introductions or lead lists — risk-free</h3>
          <p className="mt-2 text-sm">Receive carefully curated intros or masked lead lists with export advice.</p>
        </div>
      </section>

      <section className="section container grid md:grid-cols-3 gap-6">
        <div className="card p-6"><h3 className="font-semibold text-lg">For Buyers</h3><p className="mt-2 text-sm">Find trusted suppliers. We verify, vet, and introduce the best-fit options — at no risk.</p></div>
        <div className="card p-6"><h3 className="font-semibold text-lg">For Suppliers</h3><p className="mt-2 text-sm">Get qualified customer leads and outreach support to new regions.</p></div>
        <div className="card p-6"><h3 className="font-semibold text-lg">Free Consulting</h3><p className="mt-2 text-sm">We understand your goals first. We don’t sell lists — we deliver relationships.</p></div>
      </section>

      <section className="section container">
        <h2 className="h2 mb-6">Industries We Serve</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {["food-ingredients","agricultural","machinery","home-electronics","home-decor","it"].map((slug,i)=> (
            <a key={slug} href={`/industries#${slug}`} className="card p-5 hover:shadow-lg">
              <div className="text-4xl">📌</div>
              <p className="mt-2 capitalize">{slug.replace('-',' ')}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section container grid md:grid-cols-2 gap-6">
        {testimonials.map((t,i)=> (
          <div key={i} className="card p-6">
            <StarRating stars={t.stars} />
            <p className="mt-3 italic">“{t.quote}”</p>
            <p className="mt-2 text-sm opacity-80">{t.flag} — {t.author}</p>
            <div className="mt-4 opacity-40 text-sm">[Company logos placeholder]</div>
          </div>
        ))}
      </section>

      <FAQ />
    </>
  )
}
