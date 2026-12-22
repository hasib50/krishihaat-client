import { authClient } from "./auth-client";

// Sends the BetterAuth JWT with every protected request
export async function apiFetch(path, options = {}, retried = false) {
  const { data } = await authClient.token();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${data?.token}`, ...options.headers },
  });
  const body = await res.json().catch(() => ({}));
  // The very first call can run before the token is ready, so try once more
  if (res.status === 401 && !retried) return apiFetch(path, options, true);
  if (!res.ok) throw Object.assign(new Error(body.message || "Request failed"), { status: res.status });
  return body;
}
