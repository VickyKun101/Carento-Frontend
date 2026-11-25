import { error } from "console";

const ROOT = `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5050"}/api/v1`;

type ApiResult<T> = { status: boolean; message?: string; data?: T };

export type Listing = {
  type: "rent" | "buy";
  listingId: string;
  slug: string;
  title: string;
  description: string | null;
  price: string; // daily rate for rent, asking price for buy
  currency: string;
  securityDeposit?: string;
  rentalType?: "self_drive" | "chauffeur";
  minimumRentalDays?: number;
  maximumRentalDays?: number | null;
  vehicleId: string;
  year: number;
  transmission: string | null;
  fuelType: string | null;
  mileageKm: number;
  color: string | null;
  seats: number;
  condition: string;
  make: string;
  model: string;
  category: string | null;
  image: string | null;
  createdAt: string;
};

export type CreatedOrder = {
  id: string;
  bookingNumber?: string; // rentals
  orderNumber?: string; // purchases
  totalAmount: string;
  currency: string;
};

// The login saves the token in localStorage under "token".
// Older logins saved it wrapped in quotes, so handle both.
function getToken(): string | null {
  try {
    const raw = localStorage.getItem("token");
    if (!raw) return null;
    return raw.startsWith('"') ? JSON.parse(raw) : raw;
  } catch {
    return null;
  }
}

async function request<T = unknown>(path: string, init?: RequestInit): Promise<T> {
  const token = getToken();

  const res = await fetch(`${ROOT}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
  });

  if (res.status === 401) {
    try {
      localStorage.removeItem("token");
    } catch {}
    throw new Error("Your session has expired. Please log in again.");
  }
  const json: ApiResult<T> = await res
    .json()
    .catch(() => ({ status: false, message: "Invalid response from server" }));

  if (!res.ok || !json.status) throw new Error(json.message ?? "Request failed");
  return json.data as T;
}

const post = <T>(path: string, body?: unknown) =>
  request<T>(path, { method: "POST", body: body ? JSON.stringify(body) : undefined });

// Public
export const getListings = (type?: "rent" | "buy") =>
  request<Listing[]>(`/listings${type ? `?type=${type}` : ""}`);

// Customer (login required)
export const createRental = (b: {
  listingId: string;
  pickupAt: string;
  returnAt: string;
  pickupLocation: string;
  driverName?: string;
}) => post<CreatedOrder>("/orders/rent", b);
export const createSale = (listingId: string) => post<CreatedOrder>("/orders/buy", { listingId });
export const payRental = (id: string) => post(`/orders/rentals/${id}/pay`);
export const paySale = (id: string) => post(`/orders/sales/${id}/pay`);
export const getMyOrders = () => request("/orders/me");

// Admin
export const getSales = (qs = "") => request(`/sales${qs}`);
export const getSalesSummary = () => request("/sales/summary");
export const updateSaleStatus = (type: "buy" | "rent", id: string, status: string) =>
  request(`/sales/${type}/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
