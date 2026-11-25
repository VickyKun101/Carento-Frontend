"use client";

import { useState } from "react";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  Calendar, 
  Search, 
  Download, 
  Filter, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  ArrowUpRight,
  User,
  Car
} from "lucide-react";
import { toast } from "react-toastify";

export interface SaleTransaction {
  id: string;
  transactionRef: string;
  customerName: string;
  customerEmail: string;
  carName: string;
  carPlate: string;
  amount: number;
  paymentMethod: "Card" | "Bank Transfer" | "USSD" | "Wallet";
  status: "completed" | "pending" | "failed" | "refunded";
  rentalDuration: string; // e.g. "3 Days"
  startDate: string;
  createdAt: string;
}

const mockTransactions: SaleTransaction[] = [
  {
    id: "tx-101",
    transactionRef: "CTR-89210-2026",
    customerName: "Oluwaseun Adeleke",
    customerEmail: "o.adeleke@gmail.com",
    carName: "Mercedes-Benz GLE 450",
    carPlate: "ABJ-102-AA",
    amount: 360000,
    paymentMethod: "Card",
    status: "completed",
    rentalDuration: "3 Days",
    startDate: "2026-10-18",
    createdAt: "2026-10-17 14:20",
  },
  {
    id: "tx-102",
    transactionRef: "CTR-89211-2026",
    customerName: "Chidi Nwachukwu",
    customerEmail: "chidi.nwa@yahoo.com",
    carName: "Toyota Camry 2023",
    carPlate: "LAG-842-XY",
    amount: 90000,
    paymentMethod: "Bank Transfer",
    status: "completed",
    rentalDuration: "2 Days",
    startDate: "2026-10-19",
    createdAt: "2026-10-17 11:05",
  },
  {
    id: "tx-103",
    transactionRef: "CTR-89212-2026",
    customerName: "Aisha Bello",
    customerEmail: "aisha.bello@corp.ng",
    carName: "BMW M4 Competition",
    carPlate: "KNO-491-BB",
    amount: 150000,
    paymentMethod: "Card",
    status: "pending",
    rentalDuration: "1 Day",
    startDate: "2026-10-20",
    createdAt: "2026-10-17 09:30",
  },
  {
    id: "tx-104",
    transactionRef: "CTR-89213-2026",
    customerName: "Emeka Okafor",
    customerEmail: "emeka.ok@outlook.com",
    carName: "Lexus RX 350",
    carPlate: "KJA-312-LS",
    amount: 220000,
    paymentMethod: "USSD",
    status: "failed",
    rentalDuration: "2 Days",
    startDate: "2026-10-17",
    createdAt: "2026-10-16 18:45",
  },
];

export default function AdminSalesPage() {
  const [transactions, setTransactions] = useState<SaleTransaction[]>(mockTransactions);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [selectedMethod, setSelectedMethod] = useState<string>("All");

  // Analytics Metrics Calculations
  const totalRevenue = transactions
    .filter((t) => t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0);

  const completedSalesCount = transactions.filter((t) => t.status === "completed").length;
  const pendingCount = transactions.filter((t) => t.status === "pending").length;
  const failedCount = transactions.filter((t) => t.status === "failed").length;

  // Search & Filter Logic
  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch =
      item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.carName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.transactionRef.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || item.status === selectedStatus;

    const matchesMethod =
      selectedMethod === "All" || item.paymentMethod === selectedMethod;

    return matchesSearch && matchesStatus && matchesMethod;
  });

  const handleExportCSV = () => {
    toast.success("Sales report exported successfully!");
  };

  const getStatusBadge = (status: SaleTransaction["status"]) => {
    switch (status) {
      case "completed":
        return (
         <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800">
            <CheckCircle2 size={13} /> Completed
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800">
            <Clock size={13} /> Pending
          </span>
        );
      case "failed":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800">
            <XCircle size={13} /> Failed
          </span>
        );
      case "refunded":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
            Refunded
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Sales & Revenue Analytics
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Monitor rental earnings, track payment statuses, and view complete transaction history.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-green-600/20">
          <Download size={16} /> Export CSV Report
        </button>
      </div>

      {/* METRICS CARDS (MATCHES DARK DASHBOARD STYLE) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Revenue */}
        <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Earnings</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              ₦{totalRevenue.toLocaleString()}
            </p>
            <span className="inline-flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-1">
              <TrendingUp size={12} className="mr-1 text-green-400" /> +20.4% this month
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <DollarSign size={24} />
          </div>
        </div>

        {/* Completed Bookings */}
        <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Completed Sales</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">+{completedSalesCount}</p>
            <span className="inline-flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-1">
               <TrendingUp size={12} className="mr-1" /> +34 transactions
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <CreditCard size={24} />
          </div>
        </div>

        {/* Pending Settlements */}
        <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Pending Orders</p>
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">{pendingCount}</p>
            <span className="text-xs text-slate-400 mt-1 block">Awaiting verification</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Clock size={24} />
          </div>
        </div>

        {/* Failed / Declined */}
        <div className="bg-white dark:bg-slate-900/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Failed / Bounced</p>
            <p className="text-2xl font-bold text-rose-600 dark:text-rose-400 mt-1">{failedCount}</p>
            <span className="inline-flex items-center text-xs font-medium text-rose-600 dark:text-rose-400 mt-1">
              <TrendingDown size={12} className="mr-1" /> -2.1% retry rate
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center">
            <XCircle size={24} />
          </div>
        </div>
      </div>

      {/* SEARCH AND FILTER CONTROL PANEL */}
      <div className="bg-white dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search ref, customer, or car..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl text-sm outline-none focus:border-green-500 transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Filter Selects */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-slate-400 hidden sm:inline-block" />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-sm font-medium outline-none focus:border-green-500">
              <option value="All">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <select
            value={selectedMethod}
            onChange={(e) => setSelectedMethod(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-sm font-medium outline-none focus:border-green-500"
          >
            <option value="All">All Payment Methods</option>
            <option value="Card">Card</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="USSD">USSD</option>
            <option value="Wallet">Wallet</option>
          </select>
        </div>
      </div>

      {/* TRANSACTIONS TABLE */}
      <div className="bg-white dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                <th className="py-3.5 px-4">Ref & Customer</th>
                <th className="py-3.5 px-4">Rented Vehicle</th>
                <th className="py-3.5 px-4">Duration</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Method</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Date & Time</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm text-slate-700 dark:text-slate-300">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-400 font-medium">
                    No transactions found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    {/* Customer & Ref */}
                    <td className="py-3.5 px-4">
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <User size={14} className="text-slate-400" />
                          {tx.customerName}
                        </p>
                        <p className="text-xs font-mono text-slate-400 mt-0.5">{tx.transactionRef}</p>
                      </div>
                    </td>

                    {/* Car Name & Plate */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <Car size={14} className="text-green-600 dark:text-green-400 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-slate-800 dark:text-slate-200">{tx.carName}</p>
                          <p className="text-xs font-mono text-slate-400 uppercase">{tx.carPlate}</p>
                        </div>
                      </div>
                    </td>

                    {/* Duration */}
                    <td className="py-3.5 px-4">
                      <span className="text-xs font-semibold px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {tx.rentalDuration}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                      ₦{tx.amount.toLocaleString()}
                    </td>

                    {/* Method */}
                    <td className="py-3.5 px-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {tx.paymentMethod}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">{getStatusBadge(tx.status)}</td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-right text-xs text-slate-400 font-mono">
                      {tx.createdAt}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}