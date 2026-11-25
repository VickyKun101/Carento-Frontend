// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import { FaCar, FaMagnifyingGlass } from "react-icons/fa6";
// import { getListings, type Listing } from "@/api/order-api";
// import VehicleCard from "@/components/vehicle-order/VehicleCard";
// import OrderModal from "@/components/vehicle-order/OrderModal";

// type Tab = "all" | "rent" | "buy";
// type Sort = "newest" | "price_asc" | "price_desc";

// const tabs: { id: Tab; label: string }[] = [
//   { id: "all", label: "All vehicles" },
//   { id: "rent", label: "Rent" },
//   { id: "buy", label: "Buy" },
// ];


// export default function VehiclesPage() {
//   const [listings, setListings] = useState<Listing[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [tab, setTab] = useState<Tab>("all");
//   const [query, setQuery] = useState("");
//   const [sort, setSort] = useState<Sort>("newest");
//   const [selected, setSelected] = useState<Listing | null>(null);

//   const load = useCallback(async () => {
//     setLoading(true);
//     setError("");
//     try {
//       setListings(await getListings());
//     } catch (e) {
//       setError(e instanceof Error ? e.message : "Could not load vehicles");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     load();
//   }, [load]);

//   // Rent prices are per day and sale prices are totals, so price sorting
//   // only makes sense inside one tab.
//   const effectiveSort: Sort = tab === "all" ? "newest" : sort;

//   const visible = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     const rows = listings.filter((l) => {
//       if (tab !== "all" && l.type !== tab) return false;
//       if (!q) return true;
//       return [l.title, l.make, l.model, l.category ?? "", String(l.year)].some((v) =>
//         v.toLowerCase().includes(q),
//       );
//     });

//     return [...rows].sort((a, b) => {
//       if (effectiveSort === "price_asc") return Number(a.price) - Number(b.price);
//       if (effectiveSort === "price_desc") return Number(b.price) - Number(a.price);
//       return +new Date(b.createdAt) - +new Date(a.createdAt);
//     });
//   }, [listings, tab, query, effectiveSort]);

//   return (
//     <main className="min-h-screen bg-slate-50">
//       {/* Hero */}
//       <section className="border-b border-slate-200 bg-white">
//         <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
//           <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
//             Find your next ride
//           </h1>
//           <p className="mt-2 max-w-2xl text-slate-500">
//             Rent by the day or buy outright. Every vehicle is inspected, insured and ready to go.
//           </p>

//           {/* Controls */}
//           <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//             <div className="inline-flex w-full rounded-xl bg-slate-100 p-1 sm:w-auto">
//               {tabs.map((t) => (
//                 <button
//                   key={t.id}
//                   type="button"
//                   onClick={() => setTab(t.id)}
//                   className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all sm:flex-none ${
//                     tab === t.id
//                       ? "bg-white text-slate-900 shadow"
//                       : "text-slate-500 hover:text-slate-700"
//                   }`}
//                 >
//                   {t.label}
//                 </button>
//               ))}
//             </div>

//             <div className="flex flex-col gap-3 sm:flex-row">
//               <div className="relative">
//                 <FaMagnifyingGlass
//                   className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   size={14}
//                 />
//                 <input
//                   type="search"
//                   value={query}
//                   onChange={(e) => setQuery(e.target.value)}
//                   placeholder="Search make, model or type"
//                   className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10 sm:w-72"
//                 />
//               </div>

//               {tab !== "all" && (
//                 <select
//                   value={sort}
//                   onChange={(e) => setSort(e.target.value as Sort)}
//                   className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
//                   aria-label="Sort vehicles"
//                 >
//                   <option value="newest">Newest first</option>
//                   <option value="price_asc">Price: low to high</option>
//                   <option value="price_desc">Price: high to low</option>
//                 </select>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Results */}
//       <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
//         {!loading && !error && (
//           <p className="mb-5 text-sm text-slate-500">
//             {visible.length} vehicle{visible.length === 1 ? "" : "s"} found
//           </p>
//         )}

//         {error ? (
//           <div className="rounded-2xl border border-red-100 bg-white p-10 text-center">
//             <p className="font-medium text-slate-900">We could not load the vehicles</p>
//             <p className="mt-1 text-sm text-slate-500">{error}</p>
//             <button
//               type="button"
//               onClick={load}
//               className="mt-5 h-11 rounded-xl bg-green-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-green-700"
//             >
//               Try again
//             </button>
//           </div>
//         ) : loading ? (
//           <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
//             {Array.from({ length: 6 }).map((_, i) => (
//               <div
//                 key={i}
//                 className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
//               >
//                 <div className="aspect-[16/10] bg-slate-100" />
//                 <div className="space-y-3 p-5">
//                   <div className="h-3 w-1/4 rounded bg-slate-100" />
//                   <div className="h-5 w-3/4 rounded bg-slate-100" />
//                   <div className="h-3 w-1/2 rounded bg-slate-100" />
//                   <div className="h-10 rounded bg-slate-100" />
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : visible.length === 0 ? (
//           <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
//             <FaCar className="mx-auto text-slate-300" size={40} />
//             <p className="mt-4 font-medium text-slate-900">No vehicles match your search</p>
//             <p className="mt-1 text-sm text-slate-500">
//               Try a different keyword or switch the tab above.
//             </p>
//           </div>
//         ) : (
//           <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
//             {visible.map((l) => (
//               <VehicleCard key={`${l.type}-${l.listingId}`} listing={l} onSelect={setSelected} />
//             ))}
//           </div>
//         )}
//       </section>

//       {selected && (
//         <OrderModal
//           listing={selected}
//           onClose={() => setSelected(null)}
//           onDone={load}
//         />
//       )}
//     </main>
//   );
// }


"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { FaCar, FaMagnifyingGlass } from "react-icons/fa6";
import { getListings, type Listing } from "@/api/order-api";
import VehicleCard from "@/components/vehicle-order/VehicleCard";
import OrderModal from "@/components/vehicle-order/OrderModal";
import { useCart } from "@/context/CartContext";

type Tab = "all" | "rent" | "buy";
type Sort = "newest" | "price_asc" | "price_desc";

const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All vehicles" },
  { id: "rent", label: "Rent" },
  { id: "buy", label: "Buy" },
];


export default function VehiclesPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("newest");
  const [selected, setSelected] = useState<Listing | null>(null);
  const { addItem, hasItem } = useCart();

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setListings(await getListings());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load vehicles");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Rent prices are per day and sale prices are totals, so price sorting
  // only makes sense inside one tab.
  const effectiveSort: Sort = tab === "all" ? "newest" : sort;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = listings.filter((l) => {
      if (tab !== "all" && l.type !== tab) return false;
      if (!q) return true;
      return [l.title, l.make, l.model, l.category ?? "", String(l.year)].some((v) =>
        v.toLowerCase().includes(q),
      );
    });

    return [...rows].sort((a, b) => {
      if (effectiveSort === "price_asc") return Number(a.price) - Number(b.price);
      if (effectiveSort === "price_desc") return Number(b.price) - Number(a.price);
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });
  }, [listings, tab, query, effectiveSort]);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Find your next ride
          </h1>
          <p className="mt-2 max-w-2xl text-slate-500">
            Rent by the day or buy outright. Every vehicle is inspected, insured and ready to go.
          </p>

          {/* Controls */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="inline-flex w-full rounded-xl bg-slate-100 p-1 sm:w-auto">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all sm:flex-none ${
                    tab === t.id
                      ? "bg-white text-slate-900 shadow"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <FaMagnifyingGlass
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  size={14}
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search make, model or type"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10 sm:w-72"
                />
              </div>

              {tab !== "all" && (
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                  aria-label="Sort vehicles"
                >
                  <option value="newest">Newest first</option>
                  <option value="price_asc">Price: low to high</option>
                  <option value="price_desc">Price: high to low</option>
                </select>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!loading && !error && (
          <p className="mb-5 text-sm text-slate-500">
            {visible.length} vehicle{visible.length === 1 ? "" : "s"} found
          </p>
        )}

        {error ? (
          <div className="rounded-2xl border border-red-100 bg-white p-10 text-center">
            <p className="font-medium text-slate-900">We could not load the vehicles</p>
            <p className="mt-1 text-sm text-slate-500">{error}</p>
            <button
              type="button"
              onClick={load}
              className="mt-5 h-11 rounded-xl bg-green-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              Try again
            </button>
          </div>
        ) : loading ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <div className="aspect-[16/10] bg-slate-100" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-1/4 rounded bg-slate-100" />
                  <div className="h-5 w-3/4 rounded bg-slate-100" />
                  <div className="h-3 w-1/2 rounded bg-slate-100" />
                  <div className="h-10 rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <FaCar className="mx-auto text-slate-300" size={40} />
            <p className="mt-4 font-medium text-slate-900">No vehicles match your search</p>
            <p className="mt-1 text-sm text-slate-500">
              Try a different keyword or switch the tab above.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((l) => (
              <VehicleCard
                key={`${l.type}-${l.listingId}`}
                listing={l}
                onSelect={setSelected}
              />
            ))}
          </div>
        )}
      </section>

      {selected && (
        <OrderModal
          listing={selected}
          onClose={() => setSelected(null)}
          onDone={load}
        />
      )}
    </main>
  );
}
