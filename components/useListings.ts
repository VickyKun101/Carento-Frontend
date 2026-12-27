"use client";
import { useEffect, useState } from "react";
import { getListings, type Listing } from "@/api/order-api";

export function useListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [status, setStatus] = useState("Loading vehicles...");
  useEffect(() => {
    getListings()
      .then((rows) => {
        setListings(rows);
        setStatus(rows.length ? "" : "No vehicles are published yet.");
      })
      .catch(() => setStatus("Could not load vehicles. Refresh to try again."));
  }, []);
  return { listings, status };
}

export const bookingUrl = (l: Listing) => `/book?type=${l.type}&id=${l.listingId}`;
export const imageUrl = (src: string | null) =>
  !src ? "/images/audi.png" : /^(https?:|\/)/.test(src) ? src : `/${src}`;
