'use client'
import { contactSchema } from "@/lib/validation"
import { z } from "zod"
import { useState } from "react"

export default function ContactPage(){
  const [form,setForm] = useState({ name:"", company:"", email:"", role:"", country:"", message:"", website:"" })
  const [msg,setMsg] = useState<string | null>(null)

  async function submit(){
    try {
      contactSchema.parse(form)
      if(form.website) return setMsg("Spam detected.")
      const res = await fetch("/api/contact", { method:"POST", body: JSON.stringify(form) })
      const data = await res.json()
      setMsg(data.message || "Sent!")
      console.log("Simulated email:", data)
    } catch(e){
      setMsg((e as z.ZodError).errors?.[0]?.message ?? "Please check the form.")
    }
  }

  return (
    <section className="section container">
      <h1 className="h2 mb-6">Contact</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 card p-6 grid gap-3">
          <div className="grid md:grid-cols-2 gap-3">
            <label className="text-sm">Name<input className="w-full border rounded-xl p-2" value={form.name} onChange={e=> setForm({...form, name:e.target.value})}/></label>
            <label className="text-sm">Company<input className="w-full border rounded-xl p-2" value={form.company} onChange={e=> setForm({...form, company:e.target.value})}/></label>
            <label className="text-sm">Email<input type="email" className="w-full border rounded-xl p-2" value={form.email} onChange={e=> setForm({...form, email:e.target.value})}/></label>
            <label className="text-sm">Role<input className="w-full border rounded-xl p-2" value={form.role} onChange={e=> setForm({...form, role:e.target.value})}/></label>
            <label className="text-sm">Country<input className="w-full border rounded-xl p-2" value={form.country} onChange={e=> setForm({...form, country:e.target.value})}/></label>
          </div>
          <label className="text-sm">Message<textarea className="w-full border rounded-xl p-2 h-28" value={form.message} onChange={e=> setForm({...form, message:e.target.value})}/></label>
          {/* Honeypot */}
          <input type="text" name="website" value={form.website} onChange={e=> setForm({...form, website:e.target.value})} className="hidden" tabIndex={-1} autoComplete="off" />
          <button className="btn btn-primary" onClick={submit}>Send Message</button>
          {msg && <p className="text-sm opacity-90">{msg}</p>}
        </div>
        <aside className="card p-6">
          <p className="text-sm opacity-80">Prefer WhatsApp or a call? Reach us via the placeholders below.</p>
          <div className="mt-3 text-sm">
            <p>WhatsApp: +00 000 0000</p>
            <p>Phone: +00 000 0001</p>
            <p className="opacity-70 mt-2">We're available 9am–6pm in your timezone.</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
