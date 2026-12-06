"use client";
import { useCallback, useEffect, useState } from "react";
import { listings as verifiedListings, type Listing } from "./data";
export type Enquiry = { id: string; name: string; phone: string; interest: string; message: string; listingId?: string; createdAt: string; status: "New" | "Contacted" };
export type Viewing = { id: string; propertyId: string; propertyTitle: string; name: string; phone: string; date: string; time: string; createdAt: string; status: "Requested" | "Confirmed" };
export type RecentSearch = { id: string; label: string; area: string; transaction: string; category: string; maxPrice: string; createdAt: string };
export type DemoState = { listings: Listing[]; deletedListingIds: string[]; enquiries: Enquiry[]; viewings: Viewing[]; saved: string[]; searches: RecentSearch[]; profile: { name: string; phone: string }; settings: { phone: string; email: string; areas: string } };
export const STORAGE_KEY = "livemas-properties-preview-v1";
export const defaultState: DemoState = {
  listings: verifiedListings, deletedListingIds: [], enquiries: [], viewings: [], saved: [], searches: [], profile: { name: "", phone: "" },
  settings: { phone: "+233 55 326 0415", email: "livemaslink@gmail.com", areas: "Santasi, Patasi, Anyinam, Apire, Fankyenebra, Accra" }
};
export function readState(): DemoState {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const saved = JSON.parse(raw) as Partial<DemoState>;
    const deletedListingIds = saved.deletedListingIds || [];
    const savedListings = saved.listings || [];
    const verifiedIds = new Set(verifiedListings.map(p => p.id));
    const savedById = new Map(savedListings.map(p => [p.id, p]));
    const listings = [
      ...verifiedListings.filter(p => !deletedListingIds.includes(p.id)).map(seed => {
        const savedVersion = savedById.get(seed.id);
        return savedVersion ? { ...seed, ...savedVersion, features: savedVersion.features || seed.features, availabilityNote: savedVersion.availabilityNote || seed.availabilityNote, sourceUrl: savedVersion.sourceUrl || seed.sourceUrl } : seed;
      }),
      ...savedListings.filter(p => !verifiedIds.has(p.id) && !deletedListingIds.includes(p.id))
    ];
    return { ...defaultState, ...saved, listings, deletedListingIds, settings: { ...defaultState.settings, ...saved.settings }, profile: { ...defaultState.profile, ...saved.profile } };
  } catch { return defaultState; }
}
export function writeState(state: DemoState) {
  if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
export function useDemoStore() {
  const [state, setState] = useState<DemoState>(defaultState);
  const [ready, setReady] = useState(false);
  useEffect(() => { setState(readState()); setReady(true); }, []);
  const update = useCallback((fn: (current: DemoState) => DemoState) => {
    setState(current => { const next = fn(current); writeState(next); return next; });
  }, []);
  return { state, update, ready };
}
export function newId(prefix: string) {
  return `${prefix}-${typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2)}`;
}
