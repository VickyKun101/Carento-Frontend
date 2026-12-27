"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { getListings, type Listing } from "@/api/order-api";
import VehicleCard from "@/components/vehicle-order/VehicleCard";
import OrderModal from "@/components/vehicle-order/OrderModal";

const tabs = [
  { id: "all", label: "All cars" },
  { id: "new", label: "New cars" },
  { id: "used", label: "Used cars" },
];

export default function AllCarsPage() {
  const [tab, setTab] = useState("all");
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Listing | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setListings(await getListings());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load cars");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setTab(new URLSearchParams(window.location.search).get("tab") ?? "all");
    load();
  }, [load]);

  const choose = (id: string) => {
    setTab(id);
    window.history.replaceState(null, "", `/all-cars?tab=${id}`);
  };

  // anything not marked "new" counts as used
  const visible = listings.filter(
    (l) => tab === "all" || (l.condition.toLowerCase() === "new") === (tab === "new"),
  );

  return (
    <div className="min-h-screen mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
        {tabs.find((t) => t.id === tab)?.label ?? "All cars"}
      </h1>
      <p className="mt-2 opacity-70">Compare new and used cars available to rent or buy.</p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            onClick={() => choose(t.id)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition active:scale-95 ${
              tab === t.id ? "border-green-600 bg-green-600 text-white" : "hover:border-green-600"
            }`}
          >
            {t.label}
          </button>
        ))}
        <Link href="/vehicles" className="ml-auto py-2 text-sm font-medium underline underline-offset-4">
          Search all vehicles
        </Link>
      </div>

      <div className="mt-8">
        {loading ? (
          <p role="status">Loading cars...</p>
        ) : error ? (
          <div role="alert">
            <p>{error}</p>
            <button type="button" onClick={load} className="mt-3 rounded-lg bg-green-600 px-5 py-2 text-white">
              Try again
            </button>
          </div>
        ) : visible.length === 0 ? (
          <p>No cars in this group yet. Choose All cars to see everything listed.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((l) => (
              <VehicleCard key={`${l.type}-${l.listingId}`} listing={l} onSelect={setSelected} />
            ))}
          </div>
        )}
      </div>

      {selected && <OrderModal listing={selected} onClose={() => setSelected(null)} onDone={load} />}
    </div>
  );
}
