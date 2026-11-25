// 'use client'

// import { InventoryChart } from "@/components/admin/chart/inventory";
// import { RevenueChart } from "@/components/admin/chart/revenue";
// import SalesList from "@/components/admin/salesList";
// import StatCard from "@/components/admin/statCard"
// import { DataTable, DataTableAction, DataTableColumn } from "@/components/data-table/data-table";
// import { Badge } from "@/components/ui/badge";
// import Link from "next/link";

// const vehicles = [
//   {
//     id: "VEH-001",
//     name: "Camry XLE",
//     brand: "Toyota",
//     year: 2024,
//     price: 45000000,
//     status: "Available",
//   },
//   {
//     id: "VEH-002",
//     name: "C-Class",
//     brand: "Mercedes-Benz",
//     year: 2023,
//     price: 68000000,
//     status: "Rented",
//   },
//   {
//     id: "VEH-003",
//     name: "Accord Touring",
//     brand: "Honda",
//     year: 2022,
//     price: 38000000,
//     status: "Sold",
//   },
//   {
//     id: "VEH-004",
//     name: "RX 350",
//     brand: "Lexus",
//     year: 2024,
//     price: 92000000,
//     status: "Available",
//   },
// ];

// type Vehicle = (typeof vehicles)[number];

// export default function AdminDashboard(){

//    const columns: DataTableColumn<Vehicle>[] = [
//      { key: "id", label: "Vehicle ID" },
//      { key: "name", label: "Vehicle" },
//      { key: "brand", label: "Brand" },
//      { key: "year", label: "Year" },
//      {
//        key: "price",
//        label: "Price",
//        render: (row) =>
//          new Intl.NumberFormat("en-NG", {
//            style: "currency",
//            currency: "NGN",
//            maximumFractionDigits: 0,
//          }).format(row.price),
//      },
//      {
//        key: "status",
//        label: "Status",
//        render: (row) => <Badge variant="outline">{row.status}</Badge>,
//      },
//    ];

//    const actions: DataTableAction<Vehicle>[] = [
//      {
//        label: "View",
//        onClick: (vehicle) => console.log("View", vehicle),
//      },
//      {
//        label: "Edit",
//        onClick: (vehicle) => console.log("Edit", vehicle),
//      },
//      {
//        label: "Delete",
//        variant: "destructive",
//        onClick: (vehicle) => console.log("Delete", vehicle),
//      },
//    ];
  
//    return (
//      <div className="font-roboto">
//        <p className="">Carento Analytics</p>
//        <div className="mt-2 mb-5 grid grid-cols-1 lg:grid-cols-3 py-2 lg:gap-1.5 gap-3">
//          <div className=" lg:col-span-2">
//            <div className="grid grid-cols-1 lg:grid-cols-3  gap-2">
//              <StatCard
//                label="Total Sales"
//                count={34}
//                path="/admin/sales"
//                textLink="view sales"
//              />
//              <StatCard
//                label="Cars"
//                count={100}
//                path="/admin/cars"
//                textLink="See Cars"
//              />
//              <StatCard
//                label="Cars Rented"
//                count={20}
//                path="/admin/rentals"
//                textLink="view all"
//              />
//              <StatCard
//                label="Dealers"
//                count={55}
//                path="/admin/dealers"
//                textLink="view"
//              />
//              <StatCard
//                label="Users"
//                count={10}
//                path="/admin/users"
//                textLink="users"
//              />
//              <StatCard
//                label="Total Revenue"
//                count={24500}
//                path="/admin/rentals"
//                textLink="Account"
//              />
//            </div>
//          </div>

//          <div className=" px-2 py-2 bg-green-800 rounded-lg">
//            <div className="flex items-center justify-between">
//              <p>Top Sales</p>
//              <Link href="">see all</Link>
//            </div>

//            <div className="mt-4">
//              <SalesList
//                name="Lexus RX350"
//                brand="Toyota"
//                img="/highlander.jpg"
//              />
//            </div>
//          </div>
//        </div>

//        <p className="mb-2">Chart Analytics</p>
//        <section className="grid grid-cols-1 gap-6 xl:grid-cols-5">
//          <div className="min-w-0 xl:col-span-3">
//            <RevenueChart />
//          </div>

//          <div className="min-w-0 xl:col-span-2">
//            <InventoryChart />
//          </div>
//        </section>

//        <p className="mb-2 mt-2">Recent transaction</p>

//        <div>
//          <DataTable
//            data={vehicles}
//            columns={columns}
//            actions={actions}
//            searchKey="name"
//            searchable
//            selectable
//            pagination
//            pageSize={3}
//          />
//        </div>
//      </div>
//    );
// }

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FaArrowRight, FaRotate, FaMagnifyingGlass, FaChartLine, FaCarSide, FaClock, FaWallet } from "react-icons/fa6";
import { getSales, getSalesSummary } from "@/api/order-api";

type Summary = {
  totalRevenue: string | number;
  rentalsCount: number;
  salesCount: number;
  pendingCount: number;
};

type SaleRow = {
  id: string;
  type: "buy" | "rent";
  number: string;
  customerName: string;
  customerEmail: string;
  vehicle: string;
  amount: string | number;
  currency: string;
  status: string;
  createdAt: string;
};

const formatMoney = (amount: string | number, currency = "NGN") => {
  const value = Number(amount);
  if (!Number.isFinite(value)) return "—";
  try {
    return new Intl.NumberFormat("en-NG", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
  } catch {
    return `₦${value.toLocaleString("en-NG")}`;
  }
};

const statusClass = (status: string) => {
  if (["paid", "completed", "confirmed"].includes(status)) return "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300";
  if (["failed", "cancelled", "refunded"].includes(status)) return "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300";
  return "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300";
};

export default function AdminDashboard() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [transactions, setTransactions] = useState<SaleRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const loadDashboard = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true);
    else setLoading(true);
    setError("");
    try {
      const [summaryResult, salesResult] = await Promise.all([
        getSalesSummary() as Promise<Summary>,
        getSales("?page=1&limit=50") as Promise<{ items?: SaleRow[] }>,
      ]);
      setSummary(summaryResult);
      setTransactions(Array.isArray(salesResult.items) ? salesResult.items : []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load dashboard data.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { void loadDashboard(); }, [loadDashboard]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return transactions.filter((row) => {
      const matchesStatus = status === "all" || row.status === status;
      const matchesSearch = !term || [row.number, row.customerName, row.customerEmail, row.vehicle].some((value) => value.toLowerCase().includes(term));
      return matchesStatus && matchesSearch;
    });
  }, [transactions, search, status]);

  const metrics = [
    { label: "Recorded revenue", value: summary ? formatMoney(summary.totalRevenue) : "—", detail: "Successful payments", icon: FaWallet },
    { label: "Purchase orders", value: summary ? String(summary.salesCount) : "—", detail: "All recorded purchases", icon: FaCarSide },
    { label: "Rental bookings", value: summary ? String(summary.rentalsCount) : "—", detail: "All recorded rentals", icon: FaChartLine },
    { label: "Pending orders", value: summary ? String(summary.pendingCount) : "—", detail: "Awaiting payment or review", icon: FaClock },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-green-600">Carento overview</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">A live snapshot of sales, rentals and recent customer activity.</p>
        </div>
        <button type="button" onClick={() => void loadDashboard(true)} disabled={refreshing} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-green-500 hover:text-green-700 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          <FaRotate className={refreshing ? "animate-spin" : ""} size={13} /> {refreshing ? "Refreshing…" : "Refresh data"}
        </button>
      </header>

      {error && <div role="alert" className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"><span>{error}</span><button type="button" onClick={() => void loadDashboard()} className="font-semibold underline">Try again</button></div>}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, detail, icon: Icon }) => (
          <article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3"><p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p><span className="rounded-xl bg-green-50 p-3 text-green-700 dark:bg-green-950/40 dark:text-green-400"><Icon size={18}/></span></div>
            <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{loading ? "…" : value}</p>
            <p className="mt-1 text-xs text-slate-400">{detail}</p>
          </article>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent transactions</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Latest orders returned by the sales API.</p></div>
          <Link href="/admin/sales" className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800 dark:text-green-400">Manage sales <FaArrowRight size={12}/></Link>
        </div>
        <div className="grid gap-3 p-5 sm:grid-cols-[1fr_190px]">
          <label className="relative block"><FaMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={13}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customer, vehicle or reference" className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-green-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"/></label>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter transactions by status" className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none focus:border-green-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"><option value="all">All statuses</option>{Array.from(new Set(transactions.map((row) => row.status))).sort().map((value) => <option key={value} value={value}>{value.replace(/_/g, " ")}</option>)}</select>
        </div>
        {loading ? <p className="px-5 pb-6 text-sm text-slate-500">Loading transactions…</p> : filtered.length === 0 ? <p className="px-5 pb-8 text-sm text-slate-500">No transactions match these filters.</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800/70 dark:text-slate-400"><tr><th className="px-5 py-3 font-semibold">Reference</th><th className="px-5 py-3 font-semibold">Customer</th><th className="px-5 py-3 font-semibold">Vehicle</th><th className="px-5 py-3 font-semibold">Type</th><th className="px-5 py-3 font-semibold">Amount</th><th className="px-5 py-3 font-semibold">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filtered.slice(0, 10).map((row) => <tr key={`${row.type}:${row.id}`} className="hover:bg-slate-50 dark:hover:bg-slate-800/50"><td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800 dark:text-slate-200">{row.number}</td><td className="px-5 py-4"><p className="font-medium text-slate-800 dark:text-slate-200">{row.customerName}</p><p className="text-xs text-slate-400">{row.customerEmail}</p></td><td className="px-5 py-4 text-slate-600 dark:text-slate-300">{row.vehicle}</td><td className="px-5 py-4 capitalize text-slate-600 dark:text-slate-300">{row.type === "buy" ? "Purchase" : "Rental"}</td><td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800 dark:text-slate-200">{formatMoney(row.amount, row.currency)}</td><td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClass(row.status)}`}>{row.status.replace(/_/g, " ")}</span></td></tr>)}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4 text-xs text-slate-400 dark:border-slate-800"><span>Showing up to 10 of {filtered.length} matching records</span><Link href="/admin/sales" className="font-semibold text-green-700 dark:text-green-400">View all transactions</Link></div>
      </section>
    </div>
  );
}
