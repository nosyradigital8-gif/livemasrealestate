import type { MetadataRoute } from "next";
import { listings } from "./lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
 const origin=process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:"");
 if(!origin)return [];
 const pages=["","/properties","/about","/contact",...listings.map(item=>`/properties/${item.id}`)];
 return pages.map(path=>({url:`${origin.replace(/\/$/,"")}${path}`,lastModified:new Date(),changeFrequency:path===""?"weekly":"monthly",priority:path===""?1:path==="/properties"?0.9:0.7}));
}
