'use client'
import { industries } from "@/lib/data"
import { useState } from "react"

export default function IndustriesPage(){
  const [active,setActive] = useState<string | null>(null)
  return (
    <section className="section container">
      <h1 className="h2 mb-6">Industries</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {industries.map(i=> (
          <a key={i.id} id={i.name.toLowerCase().replace(/\s/g,'-')} href={`#${i.name.toLowerCase().replace(/\s/g,'-')}`} onClick={()=> setActive(i.id)} className="card p-5 block">
            <h3 className="font-semibold">{i.name}</h3>
            <p className="text-sm opacity-90">{i.blurb}</p>
          </a>
        ))}
      </div>

      {active && (
        <div className="card p-6 mt-6">
          {industries.filter(i=> i.id===active).map(i=> (
            <div key={i.id}>
              <h3 className="font-semibold text-lg">{i.name} — Sample Leads</h3>
              <div className="overflow-x-auto mt-3">
                <table className="w-full text-sm">
                  <thead className="text-left opacity-70">
                    <tr><th>Company</th><th>Role</th><th>Email</th><th>Region</th><th>Notes</th></tr>
                  </thead>
                  <tbody>
                    {i.leads.map((l,idx)=> (
                      <tr key={idx} className="border-t">
                        <td className="py-2">{l.company}</td>
                        <td>{l.role}</td>
                        <td><span className="blur-sm hover:blur-0 transition">{l.email}</span></td>
                        <td>{l.region}</td>
                        <td className="opacity-80">{l.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs opacity-70 mt-2">Emails masked by default — share your brief to unlock samples.</p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
