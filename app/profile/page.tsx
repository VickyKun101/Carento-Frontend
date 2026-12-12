"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { getMyOrders } from "@/api/order-api";
import { FaCar, FaClock, FaArrowRight } from "react-icons/fa6";

type OrdersData = {
  rentals?: Array<Record<string, unknown>>;
  sales?: Array<{ order: Record<string, unknown>; vehicleTitle: string }>;
};

const money = (value: unknown, currency: unknown) => {
  const amount = Number(value ?? 0);
  if (!Number.isFinite(amount)) return "—";
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: typeof currency === "string" ? currency : "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch { return `₦${amount.toLocaleString()}`; }
};

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [orders, setOrders] = useState<OrdersData | null>(null);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) return;
    setLoadingOrders(true);
    getMyOrders()
      .then((data) => setOrders(data as OrdersData))
      .catch((e) => setError(e instanceof Error ? e.message : "Could not load your orders"))
      .finally(() => setLoadingOrders(false));
  }, [isAuthenticated]);

  if (isLoading) return <main className="min-h-screen bg-slate-50 p-8 text-center dark:bg-slate-950">Loading your account…</main>;

  if (!isAuthenticated) return (
    <main className="min-h-[65vh] bg-slate-50 px-4 py-20 text-center dark:bg-slate-950">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Your Carento account</h1>
      <p className="mt-2 text-sm text-slate-500">Sign in to view your profile and order history.</p>
      <Link href="/auth" className="mt-6 inline-flex rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white">Sign in</Link>
    </main>
  );

  const rentals = orders?.rentals ?? [];
  const sales = orders?.sales ?? [];

  return (
    <main className="min-h-screen bg-slate-50 py-10 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 p-6 text-white sm:p-9">
          <p className="text-sm font-semibold uppercase tracking-wider text-green-400">Customer account</p>
          <h1 className="mt-2 text-3xl font-bold">Welcome, {user?.name || "Customer"}</h1>
          <p className="mt-2 text-sm text-slate-300">{user?.email}</p>
        </div>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><p className="text-sm text-slate-500">Rental bookings</p><p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{rentals.length}</p></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><p className="text-sm text-slate-500">Purchase orders</p><p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{sales.length}</p></div>
          <Link href="/shop" className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-green-400 dark:border-slate-800 dark:bg-slate-900"><p className="text-sm text-slate-500">Saved vehicles</p><span className="mt-2 inline-flex items-center gap-2 font-semibold text-green-700 dark:text-green-400">Open saved vehicles <FaArrowRight size={12}/></span></Link>
        </section>

        <section id="orders" className="mt-10">
          <div className="flex items-center justify-between"><h2 className="text-2xl font-bold text-slate-900 dark:text-white">My orders</h2><span className="text-xs text-slate-500">Most recent first</span></div>
          {loadingOrders ? <p className="py-8 text-sm text-slate-500">Loading order history…</p> :
            error ? <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p> :
            rentals.length + sales.length === 0 ? <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900"><FaCar className="mx-auto text-3xl text-slate-300"/><p className="mt-3 font-semibold text-slate-900 dark:text-white">No orders yet</p><p className="mt-1 text-sm text-slate-500">Your rental bookings and purchases will appear here.</p><Link href="/vehicles" className="mt-5 inline-flex rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white">Browse vehicles</Link></div> :
            <div className="mt-4 grid gap-3">
              {rentals.map((r, i) => <article key={String(r.id ?? i)} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900"><div><p className="font-semibold text-slate-900 dark:text-white">Rental · {String(r.bookingNumber ?? "Booking")}</p><p className="mt-1 text-sm text-slate-500">{String(r.pickupAt ?? "")} · {String(r.status ?? "pending")}</p></div><p className="font-bold text-slate-900 dark:text-white">{money(r.totalAmount, r.currency)}</p></article>)}
              {sales.map((s, i) => <article key={String(s.order.id ?? i)} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900"><div><p className="font-semibold text-slate-900 dark:text-white">Purchase · {s.vehicleTitle}</p><p className="mt-1 text-sm text-slate-500">{String(s.order.orderNumber ?? "Order")} · {String(s.order.status ?? "pending")}</p></div><p className="font-bold text-slate-900 dark:text-white">{money(s.order.totalAmount, s.order.currency)}</p></article>)}
            </div>}
        </section>
        
        <p className="mt-8 flex items-center gap-2 text-xs text-slate-400"><FaClock/> Order status is supplied by Carento's order service.</p>
      </div>
    </main>
  );
}
