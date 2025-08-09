'use client'
import { useEffect, useState } from "react"
import { leadRequestSchema } from "@/lib/validation"
import { z } from "zod"

export default function LeadModal(){
  const [open,setOpen] = useState(false)
  const [form,setForm] = useState({ persona:"Buyer", industry:"Food Ingredients", budget:"", regions:[] as string[], criteria:"", website:"" })
  const [msg,setMsg] = useState<string | null>(null)

  useEffect(()=>{
    const saved = localStorage.getItem("lead-form")
    if(saved){ setForm(JSON.parse(saved)); setMsg("Welcome back — we saved your preferences.") }
  },[])

  function submit(){
    try {
      const parsed = leadRequestSchema.parse(form)
      localStorage.setItem("lead-form", JSON.stringify(parsed))
      setMsg("Thanks! We’ll follow up shortly.")
      setOpen(false)
    } catch(e){
      setMsg((e as z.ZodError).errors?.[0]?.message ?? "Please check the form.")
    }
  }

  return (
    <>
      <button className="btn btn-secondary" onClick={()=> setOpen(true)}>Get Started Now</button>
      {open && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={()=> setOpen(false)}>
          <div className="card p-6 w-full max-w-lg" onClick={e=> e.stopPropagation()}>
            <h3 className="text-xl font-semibold mb-4">Tell us what you need</h3>
            <div className="grid gap-3">
              <label className="text-sm">Persona
                <select className="w-full mt-1 border rounded-xl p-2" value={form.persona} onChange={e=> setForm({...form, persona:e.target.value})}>
                  <option>Buyer</option><option>Supplier</option>
                </select>
              </label>
              <label className="text-sm">Industry
                <input className="w-full mt-1 border rounded-xl p-2" value={form.industry} onChange={e=> setForm({...form, industry:e.target.value})}/>
              </label>
              <label className="text-sm">Budget Range
                <input className="w-full mt-1 border rounded-xl p-2" value={form.budget} onChange={e=> setForm({...form, budget:e.target.value})}/>
              </label>
              <label className="text-sm">Target Regions (comma separated)
                <input className="w-full mt-1 border rounded-xl p-2" value={form.regions.join(',')} onChange={e=> setForm({...form, regions:e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})}/>
              </label>
              <label className="text-sm">Must-have criteria
                <textarea className="w-full mt-1 border rounded-xl p-2" value={form.criteria} onChange={e=> setForm({...form, criteria:e.target.value})}/>
              </label>
              {/* Honeypot */}
              <input type="text" name="website" value={form.website} onChange={e=> setForm({...form, website:e.target.value})} className="hidden" tabIndex={-1} autoComplete="off" />
              <button className="btn btn-primary mt-2" onClick={submit}>Submit</button>
              {msg && <p className="text-sm opacity-80">{msg}</p>}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
