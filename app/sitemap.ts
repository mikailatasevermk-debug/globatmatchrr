import { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://example.com"
  const routes = ["","/services","/industries","/team","/book-call","/contact"]
  return routes.map((r)=> ({ url: base + r, lastModified: new Date() }))
}
