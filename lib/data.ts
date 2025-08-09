export type Advisor = {
  id: string; name: string; title: string; regions: string; quote: string; avatar?: string;
}

export type Industry = {
  id: string; name: string; icon: string; blurb: string;
  leads: { company: string; role: string; email: string; region: string; notes: string }[]
}

export const advisors: Advisor[] = [
  { id: "angelo", name: "Angelo", title: "IT Outsourcing & Startup Support Specialist", regions: "🌍 Europe — works globally", quote: "I help startups and tech buyers grow fast by connecting them to scalable, smart outsourcing partners." },
  { id: "hakan", name: "Hakan", title: "Kitchen Appliances Market Advisor", regions: "🇲🇽 LATAM · Asia · Europe · North Africa", quote: "Whether it's a new blender model or a bulk buyer in Morocco, I help match value with vision." },
  { id: "mikail", name: "Mikail", title: "Food Ingredients & Private Label Consultant", regions: "🍽️ B2B Food · Bulk ingredients", quote: "I help food entrepreneurs and retailers build brands — from raw ingredient to retail-ready product." },
  { id: "adi", name: "Adi", title: "Home Decor & Tableware Sourcing Expert", regions: "🌏 Southeast Asia Focus", quote: "I love matching creative products with global homes — while ensuring responsible sourcing and quality." }
]

const mask = (email:string)=> email.replace(/(.{2}).+(@.+)/, (_,a,b)=> a + "***" + b)

const sampleLeads = (name:string) => Array.from({length:6}).map((_,i)=> ({
  company: f`${name} Co ${i+1}`,
  role: ["Buyer","Procurement","BD","Owner"][i%4],
  email: mask(f"lead{i+1}@{name.lower()}.example.com"),
  region: ["EU","Asia","LATAM","NA"][i%4],
  notes: "Interested in verified partners; budget TBD."
}))

export const industries: Industry[] = [
  { id:"food", name:"Food Ingredients", icon:"Utensils", blurb:"Bulk ingredients, private label, retail-ready.", leads: sampleLeads("food") },
  { id:"agri", name:"Agricultural", icon:"Sprout", blurb:"Farm inputs, agri-machinery, commodities.", leads: sampleLeads("agri") },
  { id:"machinery", name:"Machinery", icon:"Cog", blurb:"Industrial equipment, parts & MRO.", leads: sampleLeads("machinery") },
  { id:"electronics", name:"Home Electronics", icon:"Cpu", blurb:"Smart home, small appliances, OEM/ODM.", leads: sampleLeads("electronics") },
  { id:"decor", name:"Home Decor", icon:"Lamp", blurb:"Tableware, décor, sustainable sourcing.", leads: sampleLeads("decor") },
  { id:"it", name:"IT", icon:"Server", blurb:"Outsourcing, software vendors, cloud.", leads: sampleLeads("it") },
]

export const testimonials = [
  { quote: "We found 3 verified importers for our spices within two weeks!", author: "SME Exporter", flag: "🌍", stars: 5 },
  { quote: "They helped us vet reliable manufacturers for our smart home devices.", author: "Retail Buyer", flag: "🇩🇪", stars: 5 },
]

function f(strings: TemplateStringsArray, ...expr: any[]) { // tiny tagged template helper
  let out = ""
  strings.forEach((s,i)=> out += s + (expr[i] ?? ""))
  return out
}
