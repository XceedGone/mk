// Thin fetch wrapper. Set VITE_API_URL in .env to call your PHP backend.
const BASE = import.meta.env.VITE_API_URL || ''

export async function api(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

export const useMock = !BASE
