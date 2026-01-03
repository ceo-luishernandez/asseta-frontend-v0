"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { isAuthenticated } from "@/lib/demo-auth"

/**
 * Client-side route protection for demo auth.
 * Wrap the /app segment with this to require a demo session.
 */
export function AuthGate({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const authed = isAuthenticated()
    if (!authed) {
      // Prevent loop if we're already on login
      if (pathname !== "/login") router.replace("/login")
    }
    setReady(true)
  }, [router, pathname])

  if (!ready) return null
  if (!isAuthenticated()) return null
  return <>{children}</>
}
