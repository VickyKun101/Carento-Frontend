"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { FaCircleCheck, FaXmark } from "react-icons/fa6";
import { useAuth } from "@/context/AuthContext";
import {
  createRental,
  createSale,
  payRental,
  paySale,
  type Listing,
} from "@/api/order-api";
import { formatMoney } from "./format";

type Props = {
  listing: Listing;
  onClose: () => void;
  onDone?: () => void; // called after a successful order so the page can refresh
};

const DAY_MS = 24 * 60 * 60 * 1000;

// "2026-11-21T10:00" in the user's local time, as datetime-local inputs expect
function toLocalInput(d: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

const inputClass =
  "w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10";

// Details typed into the home page search arrive in the page address
function fromSearch(key: string) {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get(key) ?? "";
}

export default function OrderModal({ listing, onClose, onDone }: Props) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const isRent = listing.type === "rent";

  const [pickupAt, setPickupAt] = useState(() => fromSearch("pickUpAt"));
  const [returnAt, setReturnAt] = useState(() => fromSearch("returnAt"));
  const [pickupLocation, setPickupLocation] = useState(() => fromSearch("pickUp"));
  const [driverName, setDriverName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ number: string; total: string } | null>(null);

  // If the order was created but payment failed, retry only the payment.
  const pending = useRef<{ id: string; number: string; total: string } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const days = useMemo(() => {
    if (!pickupAt || !returnAt) return 0;
    const ms = new Date(returnAt).getTime() - new Date(pickupAt).getTime();
    return ms > 0 ? Math.ceil(ms / DAY_MS) : 0;
  }, [pickupAt, returnAt]);

  const rentalAmount = days * Number(listing.price);
  const deposit = Number(listing.securityDeposit ?? 0);
  const total = isRent ? rentalAmount + deposit : Number(listing.price);

  const validate = () => {
    if (!isRent) return "";
    if (!pickupAt || !returnAt) return "Choose your pickup and return date and time.";
    if (days < 1) return "Return time must be after pickup time.";
    if (new Date(pickupAt) < new Date()) return "Pickup time cannot be in the past.";
    if (listing.minimumRentalDays && days < listing.minimumRentalDays)
      return `Minimum rental is ${listing.minimumRentalDays} day(s).`;
    if (listing.maximumRentalDays && days > listing.maximumRentalDays)
      return `Maximum rental is ${listing.maximumRentalDays} day(s).`;
    if (!pickupLocation.trim()) return "Enter a pickup location.";
    if (listing.rentalType === "chauffeur" && !driverName.trim())
      return "Enter the passenger or driver contact name for chauffeur service.";
    return "";
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const problem = validate();
    if (problem) return setError(problem);

    setSubmitting(true);
    try {
      if (!pending.current) {
        if (isRent) {
          const b = await createRental({
            listingId: listing.listingId,
            pickupAt: new Date(pickupAt).toISOString(),
            returnAt: new Date(returnAt).toISOString(),
            pickupLocation: pickupLocation.trim(),
            driverName: driverName.trim() || undefined,
          });
          pending.current = { id: b.id, number: b.bookingNumber ?? "", total: b.totalAmount };
        } else {
          const o = await createSale(listing.listingId);
          pending.current = { id: o.id, number: o.orderNumber ?? "", total: o.totalAmount };
        }
      }

      // Test payment: no real money moves. Swap for a real gateway later.
      if (isRent) await payRental(pending.current.id);
      else await paySale(pending.current.id);

      setResult({ number: pending.current.number, total: pending.current.total });
      toast.success(isRent ? "Rental confirmed" : "Purchase confirmed");
      onDone?.();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(
        pending.current
          ? `Your order was saved, but payment failed: ${message}. Press the button to try payment again.`
          : message,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isRent ? "Rent vehicle" : "Buy vehicle"}>
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-green-600">
              {isRent ? "Rent this vehicle" : "Buy this vehicle"}
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">{listing.title}</h2>
            <p className="text-sm text-slate-500">
              {listing.make} {listing.model} &middot; {listing.year}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <FaXmark size={18} />
          </button>
        </div>

        {/* Not logged in */}
        {!isAuthenticated ? (
          <div className="mt-6 rounded-2xl bg-slate-50 p-5 text-center">
            <p className="text-sm text-slate-600">
              You need an account to {isRent ? "rent" : "buy"} a vehicle.
            </p>
            <button
              type="button"
              onClick={() => router.push("/auth")}
              className="mt-4 h-11 rounded-xl bg-green-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-green-700">
              Log in to continue
            </button>
          </div>
        ) : result ? (
          /* Success */
          <div className="mt-8 text-center">
            <FaCircleCheck className="mx-auto text-green-600" size={48} />
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              {isRent ? "Your rental is confirmed" : "Your purchase is confirmed"}
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Reference <span className="font-semibold text-slate-800">{result.number}</span>
              <br />
              Total paid {formatMoney(result.total, listing.currency)}
            </p>
            <p className="mt-3 text-xs text-slate-400">
              This was a test payment. No real money was charged.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 h-11 w-full rounded-xl bg-slate-900 text-sm font-semibold text-white transition-colors hover:bg-black">
              Done
            </button>
          </div>
        ) : (
          /* Order form */
          <form onSubmit={submit} className="mt-6 space-y-4">
            {isRent ? (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Pickup
                    <input
                      type="datetime-local"
                      value={pickupAt}
                      min={toLocalInput(new Date())}
                      onChange={(e) => setPickupAt(e.target.value)}
                      className={`${inputClass} mt-1.5`}
                      required
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Return
                    <input
                      type="datetime-local"
                      value={returnAt}
                      min={pickupAt || toLocalInput(new Date())}
                      onChange={(e) => setReturnAt(e.target.value)}
                      className={`${inputClass} mt-1.5`}
                      required
                    />
                  </label>
                </div>

                <label className="block text-sm font-medium text-slate-700">
                  Pickup location
                  <input
                    type="text"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="e.g. Lekki Phase 1, Lagos"
                    className={`${inputClass} mt-1.5`}
                    required
                  />
                </label>

                {listing.rentalType === "chauffeur" && (
                  <label className="block text-sm font-medium text-slate-700">
                    Contact name for the chauffeur
                    <input
                      type="text"
                      value={driverName}
                      onChange={(e) => setDriverName(e.target.value)}
                      placeholder="Full name"
                      className={`${inputClass} mt-1.5`}
                      required
                    />
                  </label>
                )}

                {/* Price breakdown */}
                <dl className="space-y-2 rounded-2xl bg-slate-50 p-4 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <dt>
                      {formatMoney(listing.price, listing.currency)} x {days || 0} day
                      {days === 1 ? "" : "s"}
                    </dt>
                    <dd>{formatMoney(rentalAmount, listing.currency)}</dd>
                  </div>
                  {deposit > 0 && (
                    <div className="flex justify-between text-slate-600">
                      <dt>Security deposit</dt>
                      <dd>{formatMoney(deposit, listing.currency)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                    <dt>Total</dt>
                    <dd>{formatMoney(total, listing.currency)}</dd>
                  </div>
                </dl>
                {listing.minimumRentalDays && listing.minimumRentalDays > 1 && (
                  <p className="text-xs text-slate-400">
                    Minimum rental: {listing.minimumRentalDays} days.
                  </p>
                )}
              </>
            ) : (
              <dl className="space-y-2 rounded-2xl bg-slate-50 p-4 text-sm">
                <div className="flex justify-between text-slate-600">
                  <dt>Vehicle</dt>
                  <dd>
                    {listing.make} {listing.model}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                  <dt>Total</dt>
                  <dd>{formatMoney(total, listing.currency)}</dd>
                </div>
              </dl>
            )}

            {error && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-600 text-sm font-semibold text-white shadow-lg shadow-green-600/20 transition-all hover:bg-green-700 active:bg-green-800 disabled:cursor-not-allowed disabled:opacity-70">
              {submitting ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Processing...
                </>
              ) : pending.current ? (
                "Retry payment (test)"
              ) : (
                `Confirm and pay (test)`
              )}
            </button>
            <p className="text-center text-xs text-slate-400">
              Test mode: no real money is charged.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
