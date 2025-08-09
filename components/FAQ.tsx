const faqs = [
  { q: "How do you verify suppliers and buyers?", a: "We use human researchers, reference checks, and sample orders when relevant."},
  { q: "What are timelines?", a: "Most matches within 7–14 days for common categories; custom research may take longer."},
  { q: "How do you price?", a: "Free consultation. Fixed-fee research or success-based introductions depending on scope."},
  { q: "Do you sign NDAs?", a: "Yes. We frequently work under MNDA for sensitive projects."},
  { q: "Can I see samples?", a: "We can share a masked sample with company names and roles before engagement."},
  { q: "What are your data sources?", a: "Direct outreach, trade data, directories, shows, referrals, and internal network."},
]

export default function FAQ(){
  return (
    <section className="section container">
      <h2 className="h2 mb-6">FAQ</h2>
      <div className="space-y-3">
        {faqs.map((f,i)=> (
          <details key={i} className="card p-4">
            <summary className="cursor-pointer font-medium">{f.q}</summary>
            <p className="mt-2 text-sm opacity-90">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
