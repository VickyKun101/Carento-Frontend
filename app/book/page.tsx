"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { createRental, createSale, payRental, paySale } from "@/api/order-api";
import { useListings, imageUrl } from "@/components/useListings";
import { formatMoney } from "@/components/vehicle-order/format";

const input = "mt-1 w-full h-11 rounded-xl border border-slate-300 bg-transparent px-3 text-sm";
const button = "h-12 w-full rounded-xl bg-green-600 font-semibold text-white hover:bg-green-700 active:scale-95 disabled:opacity-60";

export default function BookPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { listings, status } = useListings();
  const [pick, setPick] = useState({ type: "", id: "" });
  const [form, setForm] = useState({ pickupAt: "", returnAt: "", pickupLocation: "", driverName: "" });
  const [step, setStep] = useState<"details" | "checkout" | "held" | "done">("details");
  const [order, setOrder] = useState({ id: "", number: "", total: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setPick({ type: p.get("type") ?? "", id: p.get("id") ?? "" });
    sessionStorage.removeItem("carentoReturnTo");
  }, []);

  const listing = listings.find((l) => l.type === pick.type && l.listingId === pick.id);
  if (!listing)
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p role="status">{status || "This vehicle is no longer available."}</p>
        <Link href="/vehicles" className="mt-4 inline-block underline">Browse vehicles</Link>
      </div>
    );

  const isRent = listing.type === "rent";
  const other = listings.find((l) => l.vehicleId === listing.vehicleId && l.type !== listing.type);
  const days = isRent && form.pickupAt && form.returnAt
    ? Math.max(0, Math.ceil((+new Date(form.returnAt) - +new Date(form.pickupAt)) / 86400000))
    : 0;
  const deposit = Number(listing.securityDeposit ?? 0);
  const total = isRent ? days * Number(listing.price) + deposit : Number(listing.price);
  const money = (n: number | string) => formatMoney(n as any, listing.currency);

  const review = (e: React.FormEvent) => {
    e.preventDefault();
    let problem = "";
    if (isRent) {
      if (new Date(form.pickupAt) < new Date()) problem = "Pickup time must be in the future.";
      else if (days < 1) problem = "Return time must be after pickup time.";
      else if (days < (listing.minimumRentalDays ?? 1)) problem = `Minimum rental is ${listing.minimumRentalDays} days.`;
      else if (listing.maximumRentalDays && days > listing.maximumRentalDays) problem = `Maximum rental is ${listing.maximumRentalDays} days.`;
    }
    setError(problem);
    if (!problem) setStep("checkout");
  };

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  };

  // Creating the order is what locks the car
  const hold = () => run(async () => {
    if (isRent) {
      const b = await createRental({
        listingId: listing.listingId,
        pickupAt: new Date(form.pickupAt).toISOString(),
        returnAt: new Date(form.returnAt).toISOString(),
        pickupLocation: form.pickupLocation.trim(),
        driverName: form.driverName.trim() || undefined,
      });
      setOrder({ id: b.id, number: b.bookingNumber ?? "", total: b.totalAmount });
    } else {
      const o = await createSale(listing.listingId);
      setOrder({ id: o.id, number: o.orderNumber ?? "", total: o.totalAmount });
    }
    setStep("held");
  });

  const pay = () => run(async () => {
    await (isRent ? payRental(order.id) : paySale(order.id));
    setStep("done");
  });

  const field = (key: keyof typeof form, label: string, type = "text") => (
    <label className="block text-sm font-medium">
      {label}
      <input type={type} required value={form[key]} className={input}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  );

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <h1 className="text-3xl font-bold">
        {step === "done" ? "Booking confirmed" : step === "details" ? (isRent ? "Reserve this car" : "Buy this car") : "Checkout"}
      </h1>
      <img src={imageUrl(listing.image)} alt={listing.title} className="mt-5 h-52 w-full rounded-2xl object-cover" />
      <h2 className="mt-4 text-xl font-semibold">{listing.title}</h2>
      <p className="text-sm opacity-70">{money(listing.price)}{isRent ? " per day" : ""}</p>

      {step === "details" && other && (
        <button type="button" className="mt-2 text-sm font-medium underline"
          onClick={() => { setError(""); setPick({ type: other.type, id: other.listingId }); }}>
          {isRent ? "Buy it instead" : "Rent it instead"}
        </button>
      )}

      {(step === "checkout" || step === "held") && (
        <dl className="mt-5 space-y-2 rounded-2xl border p-4 text-sm">
          {isRent && <>
            <div>Pickup: {new Date(form.pickupAt).toLocaleString()}</div>
            <div>Return: {new Date(form.returnAt).toLocaleString()}</div>
            <div>Location: {form.pickupLocation}</div>
            <div>{days} day{days === 1 ? "" : "s"}, deposit {money(deposit)}</div>
          </>}
          <div className="text-lg font-bold">Total: {money(order.total || total)}</div>
        </dl>
      )}

      {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6">
        {isLoading ? <p>Checking your account...</p> : !isAuthenticated ? (
          <Link href="/auth" className={`${button} flex items-center justify-center`}
            onClick={() => sessionStorage.setItem("carentoReturnTo", `/book?type=${listing.type}&id=${listing.listingId}`)}>
            Log in to book
          </Link>
        ) : step === "details" ? (
          <form onSubmit={review} className="space-y-4">
            {isRent && <>
              {field("pickupAt", "Pickup date and time", "datetime-local")}
              {field("returnAt", "Return date and time", "datetime-local")}
              {field("pickupLocation", "Pickup location")}
              {listing.rentalType === "chauffeur" && field("driverName", "Contact name for the chauffeur")}
            </>}
            <button type="submit" className={button}>Continue to checkout</button>
          </form>
        ) : step === "checkout" ? (
          <div className="space-y-3">
            <button type="button" onClick={hold} disabled={busy} className={button}>
              {busy ? "Reserving..." : isRent ? "Confirm reservation" : "Place order"}
            </button>
            <button type="button" onClick={() => setStep("details")} disabled={busy} className="w-full py-2 text-sm underline">
              Change details
            </button>
          </div>
        ) : step === "held" ? (
          <>
            <p className="mb-3 text-sm">The car is locked for you. Reference: <b>{order.number}</b></p>
            <button type="button" onClick={pay} disabled={busy} className={button}>
              {busy ? "Processing..." : "Pay now (test)"}
            </button>
            <p className="mt-2 text-center text-xs opacity-70">Test mode: no real money is charged.</p>
          </>
        ) : (
          <>
            <p>Test payment received. Your reference is <b>{order.number}</b>.</p>
            <Link href="/" className="mt-4 inline-block underline">Back to home</Link>
          </>
        )}
      </div>
    </div>
  );
}
