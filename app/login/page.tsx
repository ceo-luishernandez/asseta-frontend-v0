"use client"

import Link from "next/link"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { isAuthenticated, loginDemo } from "@/lib/demo-auth"

export default function LoginPage() {
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated()) router.replace("/app")
  }, [router])

  return (
    <div className="min-h-screen flex">
      {/* Left side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10 items-center justify-center p-12">
        <div className="w-full max-w-lg">
          <div className="relative aspect-square">
            <img
              src="/abstract-geometric-property-map-lines-minimal.jpg"
              alt="Ilustración de propiedades"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Right side - Login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-semibold tracking-tight mb-2">ASSETA</h1>
            <p className="text-sm text-muted-foreground">Decisiones inmobiliarias con datos</p>
          </div>

          <Card className="border-border shadow-sm">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-semibold">Iniciar sesión</CardTitle>
              <CardDescription>Ingresá tu email y contraseña para acceder</CardDescription>
            </CardHeader>
            <CardContent>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault()
                  loginDemo()
                  router.push("/app")
                }}
              >
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="tu@email.com" required />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Contraseña</Label>
                    <Link href="/forgot-password" className="text-sm text-accent hover:underline">
                      ¿Olvidaste tu contraseña?
                    </Link>
                  </div>
                  <Input id="password" type="password" placeholder="••••••••" required />
                </div>
                <Button type="submit" className="w-full">
                  Iniciar sesión
                </Button>

                <p className="text-xs text-muted-foreground">
                  Modo demo: puede ingresar con cualquier correo y contraseña.
                </p>
              </form>

              <div className="mt-6 text-center text-sm">
                <span className="text-muted-foreground">¿No tenés cuenta? </span>
                <Link href="/signup" className="text-accent hover:underline font-medium">
                  Registrate
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
