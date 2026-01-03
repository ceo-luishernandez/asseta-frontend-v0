export const AUTH_KEY = "asseta_demo_auth"

/**
 * Demo-only auth helpers (frontend only).
 *
 * This intentionally does NOT validate credentials or call a backend.
 * It exists so you can navigate the UI without implementing real auth.
 */
export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false
  return localStorage.getItem(AUTH_KEY) === "true"
}

export function loginDemo(): void {
  localStorage.setItem(AUTH_KEY, "true")
}

export function logoutDemo(): void {
  localStorage.removeItem(AUTH_KEY)
}
