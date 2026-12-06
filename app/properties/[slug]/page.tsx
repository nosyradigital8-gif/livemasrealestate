import type { Metadata } from "next";
import PropertyDetails from "../../pages/PropertyDetails";
import { listings } from "../../lib/data";
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const listing=listings.find(item=>item.id===slug);if(!listing)return {title:"Property details",description:"Property details from Livemas Properties.",robots:{index:false,follow:false}};return {title:listing.title,description:`${listing.title} — ${listing.location}. Listed at GH₵${listing.priceGhs.toLocaleString("en-GH")}${listing.priceNote?` (${listing.priceNote})`:""}. Confirm current availability directly with Livemas.`}}
export function generateStaticParams(){return listings.map(({id})=>({slug:id}))}
export default async function PropertyPage({params}:Props){const {slug}=await params;return <PropertyDetails slug={slug}/>}
