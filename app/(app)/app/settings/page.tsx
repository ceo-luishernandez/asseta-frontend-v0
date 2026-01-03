import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Copy } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight mb-1">Ajustes</h1>
        <p className="text-sm text-muted-foreground">Gestioná tu cuenta y preferencias</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-muted/30">
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="organization">Organización</TabsTrigger>
          <TabsTrigger value="team">Equipo</TabsTrigger>
          <TabsTrigger value="billing">Facturación</TabsTrigger>
          <TabsTrigger value="api">API Keys</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          {/* Profile Picture */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Foto de perfil</CardTitle>
              <CardDescription>Actualizá tu foto de perfil</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xl">JP</AvatarFallback>
                </Avatar>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Cambiar foto
                  </Button>
                  <Button variant="ghost" size="sm">
                    Eliminar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Información personal</CardTitle>
              <CardDescription>Actualizá tu información de contacto</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first-name">Nombre</Label>
                  <Input id="first-name" defaultValue="Juan" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Apellido</Label>
                  <Input id="last-name" defaultValue="Pérez" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="juan@empresa.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Teléfono</Label>
                <Input id="phone" type="tel" defaultValue="+54 351 123-4567" />
              </div>
              <Button>Guardar cambios</Button>
            </CardContent>
          </Card>

          {/* Password */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Contraseña</CardTitle>
              <CardDescription>Cambiá tu contraseña</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Contraseña actual</Label>
                <Input id="current-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">Nueva contraseña</Label>
                <Input id="new-password" type="password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirmar nueva contraseña</Label>
                <Input id="confirm-password" type="password" />
              </div>
              <Button>Actualizar contraseña</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="organization" className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Información de la organización</CardTitle>
              <CardDescription>Administrá los datos de tu empresa</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="org-name">Nombre de la organización</Label>
                <Input id="org-name" defaultValue="Mi Empresa" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="org-address">Dirección</Label>
                <Input id="org-address" defaultValue="Av. Colón 1234, Córdoba" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="org-tax-id">CUIT</Label>
                  <Input id="org-tax-id" defaultValue="20-12345678-9" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="org-phone">Teléfono</Label>
                  <Input id="org-phone" defaultValue="+54 351 123-4567" />
                </div>
              </div>
              <Button>Guardar cambios</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Miembros del equipo</CardTitle>
              <CardDescription>Invitá y gestioná los miembros de tu equipo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input placeholder="email@ejemplo.com" className="flex-1" />
                <Button>Invitar</Button>
              </div>

              <div className="space-y-3 pt-4">
                {[
                  { name: "Juan Pérez", email: "juan@empresa.com", role: "Admin" },
                  { name: "María García", email: "maria@empresa.com", role: "Usuario" },
                  { name: "Carlos López", email: "carlos@empresa.com", role: "Usuario" },
                ].map((member, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-secondary">
                        {member.role}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        Editar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Plan actual</CardTitle>
              <CardDescription>Gestioná tu suscripción</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-start justify-between p-4 rounded-lg bg-secondary/30">
                <div>
                  <h3 className="font-semibold text-lg mb-1">Plan Profesional</h3>
                  <p className="text-sm text-muted-foreground mb-3">Acceso completo a todas las funciones</p>
                  <p className="text-2xl font-semibold">
                    ARS 49.900<span className="text-sm font-normal text-muted-foreground">/mes</span>
                  </p>
                </div>
                <Badge className="bg-accent/10 text-accent">Activo</Badge>
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" className="bg-transparent">
                  Cambiar plan
                </Button>
                <Button variant="ghost">Cancelar suscripción</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Método de pago</CardTitle>
              <CardDescription>Administrá tus métodos de pago</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-8 bg-primary rounded flex items-center justify-center">
                    <span className="text-primary-foreground text-xs font-semibold">VISA</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">•••• 4242</p>
                    <p className="text-xs text-muted-foreground">Vence 12/25</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  Editar
                </Button>
              </div>
              <Button variant="outline" className="w-full mt-3 bg-transparent">
                Agregar método de pago
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">API Keys</CardTitle>
              <CardDescription>Administrá tus claves de API para integraciones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium mb-1">Clave de producción</p>
                    <div className="flex items-center gap-2">
                      <code className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded truncate">
                        ak_prod_1234567890abcdefghijklmnop
                      </code>
                      <Button variant="ghost" size="sm">
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium mb-1">Clave de desarrollo</p>
                    <div className="flex items-center gap-2">
                      <code className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded truncate">
                        ak_dev_0987654321zyxwvutsrqponmlk
                      </code>
                      <Button variant="ghost" size="sm">
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button variant="outline" className="bg-transparent">
                  Generar nueva clave
                </Button>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Estas claves te permiten acceder a la API de ASSETA para integrar tasaciones, comparables y datos
                  IDECOR en tus propias aplicaciones.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
