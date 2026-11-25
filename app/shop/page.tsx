"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FaCar, FaRegTrashCan, FaArrowRight } from "react-icons/fa6";
import { getListings, type Listing } from "@/api/order-api";
import { useCart } from "@/context/CartContext";
import OrderModal from "@/components/vehicle-order/OrderModal";
import { formatMoney } from "@/components/vehicle-order/format";

export default function ShopPage() {
  const { items, removeItem } = useCart();
  const [available, setAvailable] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [availabilityError, setAvailabilityError] = useState("");
  const [selected, setSelected] = useState<Listing | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setAvailabilityError("");
      setAvailable(await getListings());
    } catch (error) {
      setAvailabilityError(error instanceof Error ? error.message : "Availability could not be checked.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const rows = useMemo(() => items.map((saved) => {
    const current = available.find(
      (listing) => listing.type === saved.type && listing.listingId === saved.listingId,
    );
    return { saved, current };
  }), [items, available]);

  return (
    <main className="min-h-screen bg-slate-50 py-10 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-green-700">Your collection</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">Saved vehicles</h1>
            <p className="mt-2 max-w-xl text-sm text-slate-500 dark:text-slate-400">
              Keep vehicles here while you decide. Availability and pricing are checked again before checkout.
            </p>
          </div>
          <Link href="/vehicles" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-green-600 px-5 text-sm font-semibold text-white hover:bg-green-700">
            Browse vehicles <FaArrowRight size={13} />
          </Link>
        </div>

        {loading ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">Checking vehicle availability…</div>
        ) : rows.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
            <FaCar className="mx-auto text-4xl text-slate-300" />
            <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">No saved vehicles yet</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Add a vehicle from the listings and it will appear here.</p>
            <Link href="/vehicles" className="mt-6 inline-flex rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700">Explore vehicles</Link>
          </div>
        ) : (
          <>
          {availabilityError && <div className="mt-6 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 sm:flex-row sm:items-center sm:justify-between"><span>We couldn't verify current vehicle availability. Checkout is disabled until this check succeeds.</span><button type="button" onClick={() => { void refresh(); }} className="font-semibold underline">Retry check</button></div>}
          <div className="mt-8 grid gap-5">
            {rows.map(({ saved, current }) => {
              const item = current ?? saved;
              const isRent = item.type === "rent";
              return (
                <article key={`${saved.type}:${saved.listingId}`} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[190px_1fr_auto] sm:items-center dark:border-slate-800 dark:bg-slate-900">
                  <div className="aspect-[16/10] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                    {item.image ? <img src={item.image} alt={item.title} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-slate-300"><FaCar size={38} /></div>}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${isRent ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-700"}`}>{isRent ? "For rent" : "For sale"}</span>
                      {!current && !availabilityError && <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">No longer available</span>}
                      {!current && availabilityError && <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">Availability unverified</span>}
                    </div>
                    <h2 className="mt-2 truncate text-lg font-bold text-slate-900 dark:text-white">{item.title}</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.make} {item.model} · {item.year}</p>
                    <p className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{formatMoney(item.price, item.currency)}{isRent && <span className="text-sm font-normal text-slate-500"> / day</span>}</p>
                    {!current && !availabilityError && <p className="mt-1 text-xs text-red-600">This vehicle is no longer listed. Remove it or browse other vehicles.</p>}
                    {!current && availabilityError && <p className="mt-1 text-xs text-amber-700">Reconnect and retry the availability check before checkout.</p>}
                  </div>
                  <div className="flex flex-wrap gap-2 sm:flex-col">
                    <button type="button" disabled={!current || Boolean(availabilityError)} onClick={() => current && setSelected(current)} className="h-10 rounded-xl bg-green-600 px-4 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-300">{isRent ? "Rent now" : "Buy now"}</button>
                    <button type="button" onClick={() => removeItem(saved.type, saved.listingId)} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-600 hover:border-red-200 hover:text-red-600 dark:border-slate-700 dark:text-slate-300"><FaRegTrashCan size={13} /> Remove</button>
                  </div>
                </article>
              );
            })}
          </div>
          </>
        )}
      </div>
      {selected && <OrderModal listing={selected} onClose={() => setSelected(null)} onDone={() => { void refresh(); }} />}
    </main>
  );
}
