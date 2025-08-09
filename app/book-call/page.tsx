'use client'
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { appointmentSchema } from "@/lib/validation"
import { z } from "zod"

export default function BookCallPage(){
  const sp = useSearchParams()
  const advisor = sp.get("advisor") ?? ""
  const [msg,setMsg] = useState<string | null>(null)
  const [loading,setLoading] = useState(false)
  const [form,setForm] = useState({
    date:"", time:"", goal:"Buyer", industry:"Food Ingredients",
    advisor, name:"", company:"", email:"", phone:"", website:""
  })

  async function submit(){
    try {
      appointmentSchema.parse(form)
      if(form.website) return setMsg("Spam detected.")
      setLoading(true)
      const res = await fetch("/api/appointments", { method:"POST", body: JSON.stringify(form)})
      const data = await res.json()
      setMsg(data.message || "Booked!")
      console.log("Simulated email:", data) // stand-in for email send
    } catch(e){
      setMsg((e as z.ZodError).errors?.[0]?.message ?? "Please check the form.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="section container">
      <h1 className="h2 mb-6">Book a Free Consultation</h1>
      <div className="card p-6 grid md:grid-cols-2 gap-4">
        <div className="grid gap-3">
          <label className="text-sm">Date<input type="date" className="w-full border rounded-xl p-2" value={form.date} onChange={e=> setForm({...form, date:e.target.value})}/></label>
          <label className="text-sm">Time<input type="time" className="w-full border rounded-xl p-2" value={form.time} onChange={e=> setForm({...form, time:e.target.value})}/></label>
          <label className="text-sm">Goal
            <select className="w-full border rounded-xl p-2 mt-1" value={form.goal} onChange={e=> setForm({...form, goal:e.target.value as any})}>
              <option>Buyer</option><option>Supplier</option>
            </select>
          </label>
          <label className="text-sm">Industry<input className="w-full border rounded-xl p-2" value={form.industry} onChange={e=> setForm({...form, industry:e.target.value})}/></label>
          <label className="text-sm">Advisor (optional)<input className="w-full border rounded-xl p-2" value={form.advisor} onChange={e=> setForm({...form, advisor:e.target.value})}/></label>
        </div>
        <div className="grid gap-3">
          <label className="text-sm">Name<input className="w-full border rounded-xl p-2" value={form.name} onChange={e=> setForm({...form, name:e.target.value})}/></label>
          <label className="text-sm">Company<input className="w-full border rounded-xl p-2" value={form.company} onChange={e=> setForm({...form, company:e.target.value})}/></label>
          <label className="text-sm">Email<input type="email" className="w-full border rounded-xl p-2" value={form.email} onChange={e=> setForm({...form, email:e.target.value})}/></label>
          <label className="text-sm">Phone (optional)<input className="w-full border rounded-xl p-2" value={form.phone} onChange={e=> setForm({...form, phone:e.target.value})}/></label>
          {/* Honeypot */}
          <input type="text" name="website" value={form.website} onChange={e=> setForm({...form, website:e.target.value})} className="hidden" tabIndex={-1} autoComplete="off" />
          <button className="btn btn-primary" onClick={submit} disabled={loading}>{loading? "Booking..." : "Book Call"}</button>
          {msg && <p className="text-sm opacity-90">{msg}</p>}
        </div>
      </div>
    </section>
  )
}
