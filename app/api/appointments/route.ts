import { NextRequest, NextResponse } from "next/server"
import { appointmentSchema } from "@/lib/validation"
import { rateLimit } from "@/lib/rateLimit"

const mem: any[] = []

export async function POST(req: NextRequest){
  const ip = req.headers.get("x-forwarded-for") ?? "anon"
  const rl = rateLimit(ip, 8, 60_000)
  if(!rl.allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 })

  const body = await req.json()
  const parsed = appointmentSchema.safeParse(body)
  if(!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 })
  if (parsed.data.website) return NextResponse.json({ error: "Spam detected" }, { status: 400 })

  mem.push({ id: mem.length+1, ...parsed.data })
  return NextResponse.json({ message: "Appointment booked! Check console for confirmation.", appointmentId: mem.length })
}
