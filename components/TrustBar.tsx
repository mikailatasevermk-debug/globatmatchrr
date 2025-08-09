import { ShieldCheck, Handshake, Languages } from "lucide-react"

export default function TrustBar(){
  const items = [
    { icon: ShieldCheck, text: "Human-verified research" },
    { icon: Handshake, text: "No list reselling" },
    { icon: Languages, text: "Cultural nuance experts" },
  ]
  return (
    <div className="container grid md:grid-cols-3 gap-3 mt-6">
      {items.map(({icon:Icon, text})=> (
        <div key={text} className="card p-4 flex items-center gap-3">
          <Icon className="w-5 h-5" /><span className="text-sm">{text}</span>
        </div>
      ))}
    </div>
  )
}
