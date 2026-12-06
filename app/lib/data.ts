export const company = {
  name: "Livemas Real Estate and Constructions",
  brand: "Livemas Properties",
  phoneDisplay: "+233 55 326 0415",
  phone: "+233553260415",
  email: "livemaslink@gmail.com",
  instagram: "https://www.instagram.com/livemasproperties/",
  areas: ["Santasi", "Patasi", "Anyinam", "Apire", "Fankyenebra", "Accra"],
  started: "Livemas Real Estate and Constructions commenced operation in 2022. Its trading sect, LivemasLink, has operated as a real estate agent since 2020.",
  about: "LREC works with conglomerate developers building residential houses in different locations, serving as a marketing consultant or contractor in some cases. The company also works with expert artisans.",
  mission: "To use proven technique for marketing, listing and selling of complete/uncompleted houses, homesites, undeveloped land, commercial and investment opportunities towards value creation for customers in Ghana and in diaspora.",
  vision: "We hope to Win, make, give and do good."
} as const;

export type Listing = {
  id: string;
  title: string;
  category: "House" | "Land";
  transaction: "Sale" | "Rent";
  area: string;
  location: string;
  priceGhs: number;
  priceNote?: string;
  bedrooms?: number;
  bathrooms?: number;
  extensions?: string;
  landSize?: string;
  description: string;
  features: string[];
  images: string[];
  lat: number;
  lng: number;
  mapLabel: string;
  mapPrecision: "area" | "exact";
  availabilityNote: string;
  sourceUrl?: string;
  sample?: boolean;
};

export const featuredProperty: Listing = {
  id: "old-krapa-house",
  title: "4 Bedroom House for Sale at Old Krapa",
  category: "House",
  transaction: "Sale",
  area: "Old Krapa",
  location: "Old Krapa, Ejisu, Ashanti Region",
  priceGhs: 550000,
  priceNote: "Negotiable",
  bedrooms: 4,
  extensions: "2 single-room self-contained extensions",
  landSize: "120 × 100 (unit not specified in source)",
  description: "A four-bedroom home in Old Krapa with two single-room self-contained extensions, comfortable living areas, and a secure, peaceful setting, according to the listing.",
  features: ["4 bedrooms", "2 single-room self-contained extensions", "Land size stated as 120 × 100; unit not given", "Comfortable living areas", "Described by Livemas as secure and peaceful"],
  images: ["/images/old-krapa-exterior.jpg"],
  lat: 6.72149,
  lng: -1.479236,
  mapLabel: "Krapa village area",
  mapPrecision: "area",
  availabilityNote: "Contact Livemas to confirm current availability, exact location, and viewing arrangements.",
  sourceUrl: "https://livemasproperties.com/property/4-bedroom-house-for-sale-at-old-krapa/"
};

export const listings: Listing[] = [
  featuredProperty,
  {
    id: "sokoban-aboabo-land",
    title: "Land for Sale at Sokoban–Aboabo",
    category: "Land", transaction: "Sale", area: "Sokoban–Aboabo",
    location: "Sokoban–Aboabo, Kumasi, Ashanti Region", priceGhs: 80000,
    priceNote: "Per plot",
    description: "Livemas lists land at Sokoban–Aboabo and describes the location as about a three-minute drive from the main road, in a secure and peaceful environment. Plot dimensions are not stated on the listing.",
    features: ["GH₵80,000 per plot", "About 3 minutes’ drive from the main road, as described by Livemas", "Described as secure and peaceful", "Plot dimensions not specified"],
    images: [], lat: 6.627959, lng: -1.618578, mapLabel: "Sokoban suburb area", mapPrecision: "area",
    availabilityNote: "The official page lists this property; contact Livemas to confirm current availability and plot details.",
    sourceUrl: "https://livemasproperties.com/property/lands-for-sale-at-sokoban-aboabo/"
  },
  {
    id: "ahenema-kokoben-mansion",
    title: "6 Bedroom Mansion at Ahenema Kokoben",
    category: "House", transaction: "Sale", area: "Ahenema Kokoben",
    location: "Ahenema Kokoben, Kumasi, Ashanti Region", priceGhs: 1500000,
    bedrooms: 6, bathrooms: 6, landSize: "100 × 100 (unit not specified in source)",
    description: "Livemas lists a six-bedroom mansion with six bathrooms, described as having spacious bedrooms, modern bathrooms, exquisite finishes, and a serene environment. The source gives the plot size as 100 × 100 without a unit.",
    features: ["6 bedrooms", "6 bathrooms", "Land size stated as 100 × 100; unit not given", "Exquisite finishes and serene environment, as described by Livemas"],
    images: [], lat: 6.61283, lng: -1.718407, mapLabel: "Kokoben locality area", mapPrecision: "area",
    availabilityNote: "The official page lists this property; contact Livemas to confirm current availability, exact plot size units, and viewing arrangements.",
    sourceUrl: "https://livemasproperties.com/property/6-bedroom-mansion-for-sale-at-ahenema-kokoben/"
  },
  {
    id: "santasi-apire-uncompleted-house",
    title: "Uncompleted 5 Bedroom House at Santasi–Apire",
    category: "House", transaction: "Sale", area: "Santasi–Apire",
    location: "Santasi–Apire, Kumasi, Ashanti Region", priceGhs: 450000,
    priceNote: "Negotiable", bedrooms: 5, bathrooms: 3,
    description: "An uncompleted five-bedroom house listed by Livemas on the main street. Its description also lists building materials on site: two trips of sand, two trips of stone, and 15,000 blocks. Confirm what remains on site with Livemas.",
    features: ["Uncompleted house", "5 bedrooms", "3 washrooms", "On the main street, as described by Livemas", "Materials stated in the listing: 2 trips of sand, 2 trips of stone, and 15,000 blocks"],
    images: [], lat: 6.655199, lng: -1.646995, mapLabel: "Santasi suburb area", mapPrecision: "area",
    availabilityNote: "The official page lists this property; contact Livemas to confirm current availability and construction status.",
    sourceUrl: "https://livemasproperties.com/property/uncompleted-5-bedroom-house-for-sale-at-santasi-apire/"
  },
  {
    id: "obeyiyie-amasaman-land",
    title: "Walled and Gated Land at Obeyiyie, Amasaman",
    category: "Land", transaction: "Sale", area: "Obeyiyie, Amasaman",
    location: "Obeyiyie, Bossu Junction, Amasaman, Greater Accra Region", priceGhs: 1000000,
    landSize: "One acre / four plots; 28,000 sq ft also stated (verify survey)",
    description: "Livemas describes four walled and gated plots at Obeyiyie, Bossu Junction, Amasaman. The listing says one acre/four plots and also states 28,000 square feet; confirm the surveyed area because the page presents both measurements. It says a Land Title Certificate is available.",
    features: ["One acre / four plots, per listing", "28,000 sq ft also stated; verify the survey area", "Walled and gated, per listing", "Land Title Certificate stated as available by Livemas"],
    images: [], lat: 5.703291, lng: -0.299065, mapLabel: "Amasaman town area", mapPrecision: "area",
    availabilityNote: "The official page labels this listing Active; still confirm current availability and verify all land documents directly before proceeding.",
    sourceUrl: "https://livemasproperties.com/property/land-for-sale-at-obeyiyie-amasaman/"
  }
];

export const serviceCards = [
  { title: "Houses for Sale", copy: "Marketing and sale of completed and uncompleted houses, homesites, and residential opportunities.", interest: "buy" },
  { title: "Lands for Sale", copy: "Marketing and sale of land for homesites, commercial use, and investment opportunities.", interest: "land" },
  { title: "Roofing Service", copy: "Roof installation and roof repairs from experienced roofing contractors.", interest: "roofing" },
  { title: "General Construction", copy: "Construction from foundation to finishing, renovation works, borehole drilling, and expert artisan services.", interest: "build" }
] as const;

export function formatGhs(amount: number) {
  return `GH₵ ${new Intl.NumberFormat("en-GH", { maximumFractionDigits: 0 }).format(amount)}`;
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${company.phone}?text=${encodeURIComponent(message)}`;
}
