const apiUrl = (import.meta.env.VITE_API_URL ?? "http://localhost:3001").replace(/\/$/, "");
export const TOKEN_KEY = "chirpy.token";
export const SESSION_EXPIRED = "chirpy:logout";

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  authenticate = true,
): Promise<T> {
  const token = authenticate ? localStorage.getItem(TOKEN_KEY) : null;
  const headers = new Headers(options.headers);
  if (options.body) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${apiUrl}${path}`, { ...options, headers });
  if (!response.ok) {
    const body: { error?: string } = await response.json().catch(() => ({}));
    if (response.status === 401 && token && token === localStorage.getItem(TOKEN_KEY)) {
      window.dispatchEvent(new Event(SESSION_EXPIRED));
    }
    throw new Error(body.error ?? `HTTP ${response.status}`);
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}
