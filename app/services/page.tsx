'use client'
import { useState } from "react"

const services = [
  { id:"cust-id", title:"Customer Identification", blurb:"Finding potential customer lists with the right contacts."},
  { id:"free-consult", title:"Free Consultancy", blurb:"Tailored consultancy at no cost."},
  { id:"market-reports", title:"Market Reports", blurb:"Detailed reports on market conditions."},
  { id:"industry-trends", title:"Industry Trends", blurb:"Insights into current trends and knowledge."},
]

export default function ServicesPage(){
  const [open,setOpen] = useState<string | null>(null)
  return (
    <section className="section container">
      <h1 className="h2 mb-6">Our Services</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {services.map(s=> (
          <div key={s.id} className="card p-5">
            <h3 className="font-semibold">{s.title}</h3>
            <p className="text-sm opacity-90 mt-2">{s.blurb}</p>
            <div className="mt-4 flex gap-2">
              <button className="btn btn-secondary" onClick={()=> setOpen(s.id)}>View Details</button>
              <button className="btn btn-primary" onClick={()=> alert("Request sample report submitted!")}>Request Sample Report</button>
            </div>
            {open===s.id && (
              <div className="mt-4 p-4 border rounded-xl">
                <p className="text-sm">Sample deliverables: lead list fields, outreach templates, market snapshots, and recommended next steps.</p>
                <button className="mt-3 link" onClick={()=> setOpen(null)}>Close</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
