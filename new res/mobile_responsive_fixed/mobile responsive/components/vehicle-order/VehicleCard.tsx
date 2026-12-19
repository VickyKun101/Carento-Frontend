// 
"use client";

import { FaCar, FaGasPump, FaGears, FaRoad, FaUserGroup } from "react-icons/fa6";
import type { Listing } from "@/api/order-api";
import { formatMoney } from "./format";

type Props = {
  listing: Listing;
  onSelect: (listing: Listing) => void;
  onAddToCart?: (listing: Listing) => void;
  isSaved?: boolean;
};

export default function VehicleCard({ listing, onSelect, onAddToCart, isSaved = false }: Props) {
  const isRent = listing.type === "rent";

  const specs = [
    { icon: FaUserGroup, label: `${listing.seats} seats` },
    { icon: FaGears, label: listing.transmission },
    { icon: FaGasPump, label: listing.fuelType },
    { icon: FaRoad, label: `${listing.mileageKm.toLocaleString()} km` },
  ].filter((s) => s.label);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60">
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        {listing.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={listing.image}
            alt={listing.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-300">
            <FaCar size={56} />
          </div>
        )}

        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white shadow ${
            isRent ? "bg-green-600" : "bg-slate-900"
          }`}
        >
          {isRent ? "For rent" : "For sale"}
        </span>
        {listing.condition && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium capitalize text-slate-700 shadow">
            {listing.condition.replace(/_/g, " ")}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        {listing.category && (
          <p className="text-xs font-medium uppercase tracking-wide text-green-600">
            {listing.category}
          </p>
        )}
        <h3 className="mt-1 line-clamp-1 text-lg font-semibold text-slate-900">
          {listing.title}
        </h3>
        <p className="text-sm text-slate-500">
          {listing.make} {listing.model} &middot; {listing.year}
        </p>

        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-slate-600">
          {specs.map(({ icon: Icon, label }) => (
            <li key={String(label)} className="flex items-center gap-2 capitalize">
              <Icon className="shrink-0 text-slate-400" size={14} />
              <span className="truncate">{label}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-xl font-bold text-slate-900">
              {formatMoney(listing.price, listing.currency)}
              {isRent && (
                <span className="text-sm font-normal text-slate-500"> / day</span>
              )}
            </p>
            {isRent && Number(listing.securityDeposit) > 0 && (
              <p className="text-xs text-slate-400">
                + {formatMoney(listing.securityDeposit ?? 0, listing.currency)} deposit
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-col gap-2">
            <button
              type="button"
              onClick={() => onSelect(listing)}
              className={`h-10 rounded-xl px-4 text-sm font-semibold text-white transition-colors ${
                isRent
                  ? "bg-green-600 hover:bg-green-700 active:bg-green-800"
                  : "bg-slate-900 hover:bg-slate-800 active:bg-black"
              }`}
            >
              {isRent ? "Rent now" : "Buy now"}
            </button>
            {onAddToCart && (
              <button
                type="button"
                onClick={() => onAddToCart(listing)}
                disabled={isSaved}
                className="h-9 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-green-500 hover:text-green-700 disabled:cursor-default disabled:bg-green-50 disabled:text-green-700">
                {isSaved ? "Saved" : "Add to saved"}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
