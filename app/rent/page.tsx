"use client";

import { useEffect, useState } from "react";
import { getListings, type Listing } from "@/api/order-api";
import VehicleCard from "@/components/vehicle-order/VehicleCard";
import OrderModal from "@/components/vehicle-order/OrderModal";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function RentPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [selected, setSelected] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addItem, hasItem } = useCart();

  useEffect(() => {
    getListings("rent").then(setListings).catch((e) => {
      setError(e instanceof Error ? e.message : "Unable to load rental vehicles");
    }).finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 py-10 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 px-6 py-10 text-white sm:px-10 sm:py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-400">Flexible journeys</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Rent a vehicle with confidence</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">Choose a vehicle, select your dates and pickup location, and complete your booking securely through the existing Carento checkout.</p>
          <Link href="/vehicles" className="mt-6 inline-flex rounded-xl bg-green-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-green-400">View all vehicles</Link>
        </div>
        <div className="mt-8 flex items-end justify-between gap-4">
          <div><h2 className="text-2xl font-bold text-slate-900 dark:text-white">Available for rent</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Rental rates are shown per day.</p></div>
          <Link href="/shop" className="text-sm font-semibold text-green-700 hover:text-green-800 dark:text-green-400">Saved vehicles</Link>
        </div>
        {loading ? <div className="py-16 text-center text-sm text-slate-500">Loading rental vehicles…</div> :
          error ? <div className="mt-6 rounded-xl bg-white p-8 text-center text-sm text-red-600 dark:bg-slate-900">{error}</div> :
          listings.length === 0 ? <div className="mt-6 rounded-xl bg-white p-12 text-center dark:bg-slate-900"><p className="font-semibold text-slate-900 dark:text-white">No rental vehicles are currently listed.</p><p className="mt-2 text-sm text-slate-500">Please check back soon.</p></div> :
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{listings.map((listing) => <VehicleCard key={listing.listingId} listing={listing} onSelect={setSelected} onAddToCart={addItem} isSaved={hasItem(listing.type, listing.listingId)} />)}</div>}
      </div>
      {selected && <OrderModal listing={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
