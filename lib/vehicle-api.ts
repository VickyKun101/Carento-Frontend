// Set NEXT_PUBLIC_API_URL in .env.local (e.g. http://localhost:5000).
// "/api/cars" must match where you mount carRouter in Express:
//   app.use("/api/cars", carRouter)

const BASE = `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5050"}/api/v1/cars`;

type ApiResult<T> = { status: boolean; message?: string; data?: T };

export async function api<T = unknown>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });

  const json: ApiResult<T> = await res
    .json()
    .catch(() => ({ status: false, message: "Invalid response from server" }));

  if (!res.ok || !json.status) {
    throw new Error(json.message ?? "Request failed");
  }
  return json.data as T;
}
