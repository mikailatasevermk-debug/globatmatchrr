import { advisors } from "@/lib/data"
import Link from "next/link"

export default function TeamPage(){
  return (
    <section className="section container">
      <h1 className="h2 mb-6">Our Team</h1>
      <p className="lead mb-6">We are global specialists with industry expertise and market insight — here to connect you with the right partners across the world.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {advisors.map(a=> (
          <div key={a.id} className="card p-5">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-slate-200" />
              <div>
                <h3 className="text-xl font-semibold">{a.name}</h3>
                <p className="opacity-90">{a.title}</p>
                <p className="text-sm mt-1">{a.regions}</p>
                <p className="text-sm mt-2 italic">“{a.quote}”</p>
                <Link href={`/book-call?advisor=${a.id}`} className="btn btn-primary mt-4">Book intro with {a.name}</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
