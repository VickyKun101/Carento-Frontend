'use client'

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { IoIosSearch } from "react-icons/io";
import Link from "next/link";
import { toast } from "react-toastify";

const fieldLabel =
  "text-[#737373] dark:text-gray-100 text-[12px] sm:text-[13px] font-medium mb-1 sm:mb-2";
const fieldInput =
  "flex-1 text-black dark:text-gray-100 font-bold text-[14px] bg-transparent border-none outline-none focus:ring-0 min-w-0 placeholder:text-[#737373] dark:placeholder-text-gray-500";

type Tab = "all" | "new" | "used";

const TABS: { value: Tab; label: string }[] = [
  { value: "all", label: "All cars" },
  { value: "new", label: "New cars" },
  { value: "used", label: "Used cars" },
];

const initialForm = { pickUp: "", dropOff: "", pickUpAt: "", returnAt: "", q: "" };
const CITIES = ["Abuja", "Lagos", "Port Harcourt", "Benin City", "Ibadan", "Enugu"];

function formatWhen(value: string) {
  if (!value) return "Choose date and time";
  return new Date(value).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" });
}

export default function Search() {
  const router = useRouter();
  const [form, setForm] = useState({ ...initialForm });
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const update = (key: keyof typeof initialForm, value: string) => {
    setError("");
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleFindVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    const { pickUp, dropOff, pickUpAt, returnAt } = form;
    let problem = "";
    if (!pickUp.trim() || !dropOff.trim() || !pickUpAt || !returnAt)
      problem = "Add both locations and both dates to search.";
    else if (new Date(pickUpAt) < new Date()) problem = "Pick-up time must be in the future.";
    else if (new Date(returnAt) <= new Date(pickUpAt)) problem = "Return time must be after pick-up.";
    if (problem) {
      setError(problem);
      toast.error(problem);
      return;
    }
    startTransition(() => router.push(`/vehicles?${new URLSearchParams(form)}`));
  };

  return (
    <div className="bg-white dark:bg-slate-900 shadow-lg p-4 sm:p-5 rounded-lg relative w-full">
      {/* Tabs + help link */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 sm:gap-3 overflow-x-auto">
          {TABS.map((tab) => (
            <Link
              key={tab.value}
              href={`/all-cars?tab=${tab.value}`}
              className="px-3 py-2 rounded-[10px] text-[13px] font-medium whitespace-nowrap text-black dark:text-gray-100 transition hover:bg-[#5edd5b] hover:text-black focus-visible:ring-2 focus-visible:ring-green-600 active:scale-95"
            >
              {tab.label}
            </Link>
          ))}
        </div>
        <Link
          href="/help"
          className="text-[#737373] dark:text-gray-100 hover:text-[#11ab59] text-[13px] font-medium whitespace-nowrap underline underline-offset-4 rounded px-1 py-2 active:scale-95"
        >
          Need help?
        </Link>
      </div>

      <form onSubmit={handleFindVehicle} noValidate>
      {/* Fields: stacked on phones, 2 columns on tablets, one row on desktop */}
      <div className="mt-4 sm:mt-5 border border-[#808080] rounded-[20px] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-evenly lg:items-center gap-4 lg:gap-5">
        <div className="min-w-0 pb-4 border-b border-[#808080]/40 sm:border-b-0 sm:pb-0">
          <p className={fieldLabel}>Pick Up Location</p>
          <div className="flex items-center gap-1">
            <input
              type="text"
              list="cities"
              aria-label="Location"
              value={form.pickUp}
              onChange={(event) => update("pickUp", event.target.value)}
              placeholder="Choose a city"
              className={fieldInput}
            />
          </div>
          <p className="mt-1 text-[11px] sm:text-[12px] text-[#737373] dark:text-gray-400">
            Where you&apos;ll collect the car
          </p>
        </div>
        <hr className="hidden lg:block bg-[#808080] w-[0.5px] h-[50px]" />

        <div className="min-w-0 pb-4 border-b border-[#808080]/40 sm:border-b-0 sm:pb-0">
          <p className={fieldLabel}>Drop Off Location</p>
          <div className="flex items-center gap-1">
            <input
              type="text"
              list="cities"
              aria-label="Location"
              value={form.dropOff}
              onChange={(event) => update("dropOff", event.target.value)}
              placeholder="Choose a city"
              className={fieldInput}
            />
          </div>
          <p className="mt-1 text-[11px] sm:text-[12px] text-[#737373] dark:text-gray-400">
            Where you&apos;ll return the car
          </p>
        </div>
        <hr className="hidden lg:block bg-[#808080] w-[0.5px] h-[50px]" />

        <div className="min-w-0 pb-4 border-b border-[#808080]/40 sm:border-b-0 sm:pb-0">
          <p className={fieldLabel}>Pick Up Date &amp; Time</p>
          <input
            type="datetime-local"
            value={form.pickUpAt}
            onChange={(event) => update("pickUpAt", event.target.value)}
            className={`${fieldInput} border border-[#808080] px-2 py-1 sm:px-1 sm:py-0 inline-block w-full sm:w-auto`}
          />
          <p className="mt-1 text-[11px] sm:text-[12px] text-[#737373] dark:text-gray-400">
            {formatWhen(form.pickUpAt)}
          </p>
        </div>
        <hr className="hidden lg:block bg-[#808080] w-[0.5px] h-[50px]" />

        <div className="min-w-0">
          <p className={fieldLabel}>Return Date &amp; Time</p>
          <input
            type="datetime-local"
            value={form.returnAt}
            onChange={(event) => update("returnAt", event.target.value)}
            className={`${fieldInput} border border-[#808080] px-2 py-1 sm:px-1 sm:py-0 inline-block w-full sm:w-auto`}
          />
          <p className="mt-1 text-[11px] sm:text-[12px] text-[#737373] dark:text-gray-400">
            {formatWhen(form.returnAt)}
          </p>
        </div>

        <div className="sm:col-span-2 lg:col-span-1 flex items-center">
          <button
            type="submit"
            disabled={isPending}
            className="w-full lg:w-auto justify-center px-4 py-3 lg:py-2 gap-1 cursor-pointer bg-[#5edd5b] hover:bg-[#70f46d] rounded-[10px] font-medium text-[14px] flex items-center whitespace-nowrap transition-colors active:scale-95"
          >
            <IoIosSearch className="size-6 lg:size-7" />
            {isPending ? "Searching..." : "Find a Vehicle"}
          </button>
        </div>
      </div>
      <input
        type="search"
        value={form.q}
        onChange={(e) => update("q", e.target.value)}
        placeholder="Make, model or type (optional), e.g. Toyota SUV"
        aria-label="Make, model or type"
        className="mt-3 w-full h-11 rounded-xl border border-slate-300 bg-transparent px-4 text-sm text-black dark:text-gray-100 focus:border-green-600 outline-none"
      />
      <datalist id="cities">
        {CITIES.map((c) => <option key={c} value={c} />)}
      </datalist>
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
      </form>
    </div>
  );
}
