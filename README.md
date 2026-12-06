# Livemas Properties

A mobile-first Next.js App Router preview for Livemas Real Estate and Constructions. Public routes include `/`, `/properties/old-krapa-house`, `/about`, and `/contact`. Demo portals are `/admin` and `/customer`; they are not linked in public navigation and are marked noindex.

## Run locally

Requirements: Node.js 20.9 or newer. Install dependencies with `npm install`; copy `.env.example` to `.env.local` if setting a canonical URL, then use `npm run dev`. Run `npm run typecheck` and `npm run build` to verify.

Set `NEXT_PUBLIC_SITE_URL` to the actual canonical HTTPS origin only after deployment; when deployed on Vercel, `VERCEL_URL` is used for deployment metadata. No hosted URL is claimed by this repository.

## Demo behavior

Admin demo credentials are `demo@livemasproperties.com` / `demo123`. Listing changes, enquiries, viewing requests, saved listings, customer profile and recent searches are kept in this browser's `localStorage`. This is a visual/functional demo, not production authentication, shared storage or enquiry delivery. Do not enter real customer information.

The Old Krapa page displays the image already supplied with the repository and named for the Old Krapa listing; its match to the official property page could not be independently confirmed, so confirm provenance before public production use. Its map pin marks the Krapa village area, not the house parcel; no exact address or coordinates were provided. The 120×100 land-size notation is shown without a unit because the source does not specify one.

## Sources and provenance

See [docs/SOURCES.md](docs/SOURCES.md) for official listing and company details, location sources, image notes and limitations.

The catalogue includes the Old Krapa house, Sokoban–Aboabo land, the Ahenema Kokoben mansion, an uncompleted Santasi–Apire house, and land at Obeyiyie in Amasaman. These are transcribed from Livemas's public listing pages; contact Livemas to confirm whether a listing is still available. Some official listing photos could not be fetched for this preview, so those entries display a clear no-photo notice rather than stock photography. The homepage also includes a property filter, service overview, enquiry guidance, area information and FAQs. The header uses the logo without a separate text wordmark.
