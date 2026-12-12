"use client";

// import { useState } from "react";
// import { 
//   DollarSign, 
//   TrendingUp, 
//   TrendingDown, 
//   CreditCard, 
//   Calendar, 
//   Search, 
//   Download, 
//   Filter, 
//   CheckCircle2, 
//   Clock, 
//   XCircle, 
//   ArrowUpRight,
//   User,
//   Car
// } from "lucide-react";
// import { toast } from "react-toastify";

// export interface SaleTransaction {
//   id: string;
//   transactionRef: string;
//   customerName: string;
//   customerEmail: string;
//   carName: string;
//   carPlate: string;
//   amount: number;
//   paymentMethod: "Card" | "Bank Transfer" | "USSD" | "Wallet";
//   status: "completed" | "pending" | "failed" | "refunded";
//   rentalDuration: string; // e.g. "3 Days"
//   startDate: string;
//   createdAt: string;
// }

// const mockTransactions: SaleTransaction[] = [
//   {
//     id: "tx-101",
//     transactionRef: "CTR-89210-2026",
//     customerName: "Oluwaseun Adeleke",
//     customerEmail: "o.adeleke@gmail.com",
//     carName: "Mercedes-Benz GLE 450",
//     carPlate: "ABJ-102-AA",
//     amount: 360000,
//     paymentMethod: "Card",
//     status: "completed",
//     rentalDuration: "3 Days",
//     startDate: "2026-10-18",
//     createdAt: "2026-10-17 14:20",
//   },
//   {
//     id: "tx-102",
//     transactionRef: "CTR-89211-2026",
//     customerName: "Chidi Nwachukwu",
//     customerEmail: "chidi.nwa@yahoo.com",
//     carName: "Toyota Camry 2023",
//     carPlate: "LAG-842-XY",
//     amount: 90000,
//     paymentMethod: "Bank Transfer",
//     status: "completed",
//     rentalDuration: "2 Days",
//     startDate: "2026-10-19",
//     createdAt: "2026-10-17 11:05",
//   },
//   {
//     id: "tx-103",
//     transactionRef: "CTR-89212-2026",
//     customerName: "Aisha Bello",
//     customerEmail: "aisha.bello@corp.ng",
//     carName: "BMW M4 Competition",
//     carPlate: "KNO-491-BB",
//     amount: 150000,
//     paymentMethod: "Card",
//     status: "pending",
//     rentalDuration: "1 Day",
//     startDate: "2026-10-20",
//     createdAt: "2026-10-17 09:30",
//   },
//   {
//     id: "tx-104",
//     transactionRef: "CTR-89213-2026",
//     customerName: "Emeka Okafor",
//     customerEmail: "emeka.ok@outlook.com",
//     carName: "Lexus RX 350",
//     carPlate: "KJA-312-LS",
//     amount: 220000,
//     paymentMethod: "USSD",
//     status: "failed",
//     rentalDuration: "2 Days",
//     startDate: "2026-10-17",
//     createdAt: "2026-10-16 18:45",
//   },
// ];

// export default function AdminSalesPage() {
//   const [transactions, setTransactions] = useState<SaleTransaction[]>(mockTransactions);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedStatus, setSelectedStatus] = useState<string>("All");
//   const [selectedMethod, setSelectedMethod] = useState<string>("All");

//   // Analytics Metrics Calculations
//   const totalRevenue = transactions
//     .filter((t) => t.status === "completed")
//     .reduce((sum, t) => sum + t.amount, 0);

//   const completedSalesCount = transactions.filter((t) => t.status === "completed").length;
//   const pendingCount = transactions.filter((t) => t.status === "pending").length;
//   const failedCount = transactions.filter((t) => t.status === "failed").length;

//   // Search & Filter Logic
//   const filteredTransactions = transactions.filter((item) => {
//     const matchesSearch =
//       item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       item.carName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       item.transactionRef.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesStatus =
//       selectedStatus === "All" || item.status === selectedStatus;

//     const matchesMethod =
//       selectedMethod === "All" || item.paymentMethod === selectedMethod;

//     return matchesSearch && matchesStatus && matchesMethod;
//   });

//   const handleExportCSV = () => {
//     toast.success("Sales report exported successfully!");
//   };

//   const getStatusBadge = (status: SaleTransaction["status"]) => {
//     switch (status) {
//       case "completed":
//         return (
//          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800">
//             <CheckCircle2 size={13} /> Completed
//           </span>
//         );
//       case "pending":
//         return (
//           <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800">
//             <Clock size={13} /> Pending
//           </span>
//         );
//       case "failed":
//         return (
//           <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800">
//             <XCircle size={13} /> Failed
//           </span>
//         );
//       case "refunded":
//         return (
//           <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
//             Refunded
//           </span>
//         );
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* PAGE HEADER */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
//             Sales & Revenue Analytics
//           </h1>
//           <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
//             Monitor rental earnings, track payment statuses, and view complete transaction history.
//           </p>
//         </div>

//         <button
//           onClick={handleExportCSV}
//           className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-green-600/20">
//           <Download size={16} /> Export CSV Report
//         </button>
//       </div>

//       {/* METRICS CARDS (MATCHES DARK DASHBOARD STYLE) */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         {/* Total Revenue */}
//         <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
//           <div>
//             <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Earnings</p>
//             <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
//               ₦{totalRevenue.toLocaleString()}
//             </p>
//             <span className="inline-flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-1">
//               <TrendingUp size={12} className="mr-1 text-green-400" /> +20.4% this month
//             </span>
//           </div>
//           <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
//             <DollarSign size={24} />
//           </div>
//         </div>

//         {/* Completed Bookings */}
//         <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
//           <div>
//             <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Completed Sales</p>
//             <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">+{completedSalesCount}</p>
//             <span className="inline-flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-1">
//                <TrendingUp size={12} className="mr-1" /> +34 transactions
//             </span>
//           </div>
//           <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
//             <CreditCard size={24} />
//           </div>
//         </div>

//         {/* Pending Settlements */}
//         <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
//           <div>
//             <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Pending Orders</p>
//             <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">{pendingCount}</p>
//             <span className="text-xs text-slate-400 mt-1 block">Awaiting verification</span>
//           </div>
//           <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center">
//             <Clock size={24} />
//           </div>
//         </div>

//         {/* Failed / Declined */}
//         <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
//           <div>
//             <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Failed / Bounced</p>
//             <p className="text-2xl font-bold text-rose-600 dark:text-rose-400 mt-1">{failedCount}</p>
//             <span className="inline-flex items-center text-xs font-medium text-rose-600 dark:text-rose-400 mt-1">
//               <TrendingDown size={12} className="mr-1" /> -2.1% retry rate
//             </span>
//           </div>
//           <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center">
//             <XCircle size={24} />
//           </div>
//         </div>
//       </div>

//       {/* SEARCH AND FILTER CONTROL PANEL */}
//       <div className="bg-white dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
//         {/* Search Input */}
//         <div className="relative w-full md:w-80">
//           <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
//           <input
//             type="text"
//             placeholder="Search ref, customer, or car..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl text-sm outline-none focus:border-green-500 transition-all placeholder:text-slate-400"
//           />
//         </div>

//         {/* Filter Selects */}
//         <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
//           <div className="flex items-center gap-2">
//             <Filter size={16} className="text-slate-400 hidden sm:inline-block" />
//             <select
//               value={selectedStatus}
//               onChange={(e) => setSelectedStatus(e.target.value)}
//               className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-sm font-medium outline-none focus:border-green-500">
//               <option value="All">All Statuses</option>
//               <option value="completed">Completed</option>
//               <option value="pending">Pending</option>
//               <option value="failed">Failed</option>
//             </select>
//           </div>

//           <select
//             value={selectedMethod}
//             onChange={(e) => setSelectedMethod(e.target.value)}
//             className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-sm font-medium outline-none focus:border-green-500"
//           >
//             <option value="All">All Payment Methods</option>
//             <option value="Card">Card</option>
//             <option value="Bank Transfer">Bank Transfer</option>
//             <option value="USSD">USSD</option>
//             <option value="Wallet">Wallet</option>
//           </select>
//         </div>
//       </div>

//       {/* TRANSACTIONS TABLE */}
//       <div className="bg-white dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
//                 <th className="py-3.5 px-4">Ref & Customer</th>
//                 <th className="py-3.5 px-4">Rented Vehicle</th>
//                 <th className="py-3.5 px-4">Duration</th>
//                 <th className="py-3.5 px-4">Amount</th>
//                 <th className="py-3.5 px-4">Method</th>
//                 <th className="py-3.5 px-4">Status</th>
//                 <th className="py-3.5 px-4 text-right">Date & Time</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm text-slate-700 dark:text-slate-300">
//               {filteredTransactions.length === 0 ? (
//                 <tr>
//                   <td colSpan={7} className="text-center py-12 text-slate-400 font-medium">
//                     No transactions found matching your criteria.
//                   </td>
//                 </tr>
//               ) : (
//                 filteredTransactions.map((tx) => (
//                   <tr key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
//                     {/* Customer & Ref */}
//                     <td className="py-3.5 px-4">
//                       <div>
//                         <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
//                           <User size={14} className="text-slate-400" />
//                           {tx.customerName}
//                         </p>
//                         <p className="text-xs font-mono text-slate-400 mt-0.5">{tx.transactionRef}</p>
//                       </div>
//                     </td>

//                     {/* Car Name & Plate */}
//                     <td className="py-3.5 px-4">
//                       <div className="flex items-center gap-1.5">
//                         <Car size={14} className="text-green-600 dark:text-green-400 flex-shrink-0" />
//                         <div>
//                           <p className="font-medium text-slate-800 dark:text-slate-200">{tx.carName}</p>
//                           <p className="text-xs font-mono text-slate-400 uppercase">{tx.carPlate}</p>
//                         </div>
//                       </div>
//                     </td>

//                     {/* Duration */}
//                     <td className="py-3.5 px-4">
//                       <span className="text-xs font-semibold px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
//                         {tx.rentalDuration}
//                       </span>
//                     </td>

//                     {/* Amount */}
//                     <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
//                       ₦{tx.amount.toLocaleString()}
//                     </td>

//                     {/* Method */}
//                     <td className="py-3.5 px-4 text-xs font-medium text-slate-500 dark:text-slate-400">
//                       {tx.paymentMethod}
//                     </td>

//                     {/* Status */}
//                     <td className="py-3.5 px-4">{getStatusBadge(tx.status)}</td>

//                     {/* Date */}
//                     <td className="py-3.5 px-4 text-right text-xs text-slate-400 font-mono">
//                       {tx.createdAt}
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, RefreshCw, Search, TrendingUp, ShoppingBag, CarFront, Clock3, CheckCircle2, XCircle, Eye } from "lucide-react";
import api from "@/api/api";
import { toast } from "react-toastify";

type Transaction = { id: string; type: "buy" | "rent"; number: string; customerName: string; customerEmail: string; vehicle: string; amount: string; currency: string; status: string; pickupAt?: string | null; returnAt?: string | null; createdAt: string };
type Summary = { salesCount: number; rentalsCount: number; pendingCount: number; completedCount: number; cancelledCount: number; orderValue: string; revenueNote: string };
const statuses = ["pending", "awaiting_payment", "confirmed", "paid", "processing", "ready_for_pickup", "active", "completed", "cancelled", "no_show", "refunded"];
const money = (value: string | number, currency = "NGN") => new Intl.NumberFormat("en-NG", { style: "currency", currency, maximumFractionDigits: 0 }).format(Number(value || 0));

export default function AdminSalesPage() {
  const [items, setItems] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Transaction | null>(null);
  const [detail, setDetail] = useState<any>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const [listRes, summaryRes] = await Promise.all([
        api.get("sales", { params: { type: type === "all" ? undefined : type, status: status === "all" ? undefined : status, search: search || undefined, page: 1, limit: 100 }, headers }),
        api.get("sales/summary", { headers }),
      ]);
      setItems(listRes.data.data.items ?? []);
      setSummary(summaryRes.data.data ?? null);
    } catch (error: any) {
      toast.error(error?.response?.data?.message ?? "Could not load sales and rental records");
    } finally { setLoading(false); }
  }, [type, status, search]);

  useEffect(() => { void load(); }, [load]);

  const exportCsv = () => {
    const columns = ["Reference", "Type", "Customer", "Email", "Vehicle", "Amount", "Currency", "Status", "Created At"];
    const rows = items.map((x) => [x.number, x.type, x.customerName, x.customerEmail, x.vehicle, x.amount, x.currency, x.status, new Date(x.createdAt).toISOString()]);
    const csv = [columns, ...rows].map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = `carento-transactions-${new Date().toISOString().slice(0, 10)}.csv`; a.click(); URL.revokeObjectURL(url);
    toast.success("Transaction report downloaded");
  };

  const openDetail = async (item: Transaction) => {
    setSelected(item); setDetail(null);
    try {
      const token = localStorage.getItem("token");
      const res = await api.get(`sales/${item.type}/${item.id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      setDetail(res.data.data);
    } catch { toast.error("Could not load transaction details"); }
  };

  const updateStatus = async (item: Transaction, nextStatus: string) => {
    try {
      const token = localStorage.getItem("token");
      await api.patch(`sales/${item.type}/${item.id}/status`, { status: nextStatus }, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      toast.success("Transaction status updated"); setSelected(null); await load();
    } catch (error: any) { toast.error(error?.response?.data?.message ?? "Status update failed"); }
  };

  const cards = [
    { label: "Purchase orders", value: summary?.salesCount ?? 0, icon: ShoppingBag },
    { label: "Rental bookings", value: summary?.rentalsCount ?? 0, icon: CarFront },
    { label: "Awaiting action", value: summary?.pendingCount ?? 0, icon: Clock3 },
    { label: "Completed", value: summary?.completedCount ?? 0, icon: CheckCircle2 },
  ];

  return <div className="space-y-6">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><div><h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Sales & bookings</h1><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Monitor real vehicle purchase orders and rental bookings from Carento customers.</p></div><div className="flex gap-2"><button onClick={() => void load()} className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold dark:border-slate-700 dark:text-white"><RefreshCw size={16}/> Refresh</button><button onClick={exportCsv} disabled={!items.length} className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"><Download size={16}/> Export CSV</button></div></div>
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">{cards.map(({label,value,icon:Icon}) => <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center justify-between"><p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p><Icon className="text-green-600" size={21}/></div><p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">{value.toLocaleString()}</p></div>)}</div>
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between"><div><p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tracked order value</p><p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{money(summary?.orderValue ?? 0)}</p><p className="mt-1 text-xs text-slate-500">{summary?.revenueNote ?? "Order value only."}</p></div><div className="flex items-center gap-2 text-sm text-slate-500"><TrendingUp size={18} className="text-green-600"/> Cancelled: {summary?.cancelledCount ?? 0}</div></div></div>
    <div className="flex flex-col md:flex-row gap-3"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search reference, customer, email or vehicle" className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-green-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"/></div><select value={type} onChange={(e) => setType(e.target.value)} className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"><option value="all">Purchases & rentals</option><option value="buy">Purchases only</option><option value="rent">Rentals only</option></select><select value={status} onChange={(e) => setStatus(e.target.value)} className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"><option value="all">All statuses</option>{statuses.map((s) => <option key={s} value={s}>{s.replaceAll("_", " ")}</option>)}</select></div>
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/70"><tr>{["Reference / Customer","Vehicle","Type","Order value","Status","Created",""].map((h)=><th key={h} className="whitespace-nowrap px-4 py-3.5">{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-100 dark:divide-slate-800">{loading ? <tr><td colSpan={7} className="py-12 text-center text-slate-500">Loading transactions...</td></tr> : items.length === 0 ? <tr><td colSpan={7} className="py-12 text-center text-slate-500">No purchase orders or rental bookings match these filters.</td></tr> : items.map((item)=><tr key={`${item.type}-${item.id}`} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30"><td className="px-4 py-4"><p className="font-semibold text-slate-900 dark:text-white">{item.customerName}</p>
    <p className="text-xs text-slate-500">{item.number} · {item.customerEmail}</p></td><td className="px-4 py-4 font-medium text-slate-700 dark:text-slate-200">{item.vehicle}</td><td className="px-4 py-4 capitalize">{item.type === "buy" ? "Purchase" : "Rental"}</td><td className="px-4 py-4 font-semibold">{money(item.amount,item.currency)}</td><td className="px-4 py-4"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold capitalize text-slate-700 dark:bg-slate-800 dark:text-slate-200">{item.status.replaceAll("_"," ")}</span></td><td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</td><td className="px-4 py-4"><button onClick={()=>void openDetail(item)} className="inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-semibold hover:border-green-500 dark:border-slate-700 dark:text-white"><Eye size={14}/> Details</button></td></tr>)}</tbody></table></div></div>
    {selected && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={()=>setSelected(null)}><div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900" onClick={(e)=>e.stopPropagation()}><div className="flex items-start justify-between"><div><h2 className="text-xl font-bold dark:text-white">Transaction details</h2><p className="mt-1 text-sm text-slate-500">{selected.number}</p></div><button onClick={()=>setSelected(null)} className="text-slate-500">✕</button></div>{!detail ? <p className="py-8 text-center text-sm text-slate-500">Loading details...</p> : <div className="mt-5 space-y-3 text-sm dark:text-slate-200"><p><b>Customer:</b> {detail.customer?.name} ({detail.customer?.email})</p><p><b>Vehicle:</b> {selected.vehicle}</p><p><b>Order value:</b> {money(selected.amount,selected.currency)}</p><p><b>Current status:</b> {selected.status.replaceAll("_"," ")}</p>{selected.type === "rent" && <><p><b>Pickup:</b> {selected.pickupAt ? new Date(selected.pickupAt).toLocaleString() : "—"}</p><p><b>Return:</b> {selected.returnAt ? new Date(selected.returnAt).toLocaleString() : "—"}</p></>}<label className="block pt-3 text-xs font-semibold uppercase text-slate-500">Update status</label><div className="flex gap-2"><select id="next-transaction-status" defaultValue={selected.status} className="h-11 flex-1 rounded-xl border px-3 dark:border-slate-700 dark:bg-slate-800">{statuses.filter((s)=>selected.type === "rent" ? s !== "refunded" : !["ready_for_pickup","active","no_show"].includes(s)).map((s)=><option key={s} value={s}>{s.replaceAll("_"," ")}</option>)}</select><button onClick={()=>{const el=document.getElementById("next-transaction-status") as HTMLSelectElement; void updateStatus(selected,el.value)}} className="rounded-xl bg-green-600 px-4 font-semibold text-white">Save</button></div></div>}</div></div>}
  </div>;
}
