import { NextRequest, NextResponse } from "next/server"
import { contactSchema } from "@/lib/validation"
import { rateLimit } from "@/lib/rateLimit"

export async function POST(req: NextRequest){
  const ip = req.headers.get("x-forwarded-for") ?? "anon"
  const rl = rateLimit(ip, 8, 60_000)
  if(!rl.allowed) return NextResponse.json({ error: "Too many requests" }, { status: 429 })

  const body = await req.json()
  const parsed = contactSchema.safeParse(body)
  if(!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 })
  if (parsed.data.website) return NextResponse.json({ error: "Spam detected" }, { status: 400 })
  return NextResponse.json({ message: "Message received — we'll be in touch soon." })
}
