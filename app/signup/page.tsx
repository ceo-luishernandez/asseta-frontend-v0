"use client"

import Link from "next/link"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { isAuthenticated, loginDemo } from "@/lib/demo-auth"

export default function SignupPage() {
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated()) router.replace("/app")
  }, [router])

  return (
    <div className="min-h-screen flex">
      {/* Left side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-accent/5 via-primary/5 to-accent/10 items-center justify-center p-12">
        <div className="w-full max-w-lg">
          <div className="relative aspect-square">
            <img
              src="/abstract-modern-cityscape-real-estate-data-visuali.jpg"
              alt="Ilustración de análisis de datos"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Right side - Signup form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-semibold tracking-tight mb-2">ASSETA</h1>
            <p className="text-sm text-muted-foreground">Decisiones inmobiliarias con datos</p>
          </div>

          <Card className="border-border shadow-sm">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-semibold">Crear cuenta</CardTitle>
              <CardDescription>Completá tus datos para comenzar</CardDescription>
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
                  <Label htmlFor="name">Nombre completo</Label>
                  <Input id="name" type="text" placeholder="Juan Pérez" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="tu@email.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organization">Organización</Label>
                  <Input id="organization" type="text" placeholder="Tu empresa" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Contraseña</Label>
                  <Input id="password" type="password" placeholder="••••••••" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirmar contraseña</Label>
                  <Input id="confirm-password" type="password" placeholder="••••••••" required />
                </div>
                <Button type="submit" className="w-full">
                  Crear cuenta
                </Button>

                <p className="text-xs text-muted-foreground">
                  Modo demo: al crear cuenta ingresás automáticamente.
                </p>
              </form>

              <div className="mt-6 text-center text-sm">
                <span className="text-muted-foreground">¿Ya tenés cuenta? </span>
                <Link href="/login" className="text-accent hover:underline font-medium">
                  Iniciá sesión
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
