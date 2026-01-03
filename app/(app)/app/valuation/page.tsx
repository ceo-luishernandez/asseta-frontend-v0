import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Download } from "lucide-react"

export default function ValuationPage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight mb-1">Tasación</h1>
        <p className="text-sm text-muted-foreground">Estimá el valor de una propiedad usando datos de mercado</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left side - Form */}
        <div className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Datos de la propiedad</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="type">Tipo de propiedad</Label>
                <Select defaultValue="departamento">
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lote">Lote</SelectItem>
                    <SelectItem value="departamento">Departamento</SelectItem>
                    <SelectItem value="casa">Casa</SelectItem>
                    <SelectItem value="comercial">Comercial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="address" placeholder="Ej: Av. Colón 1234, Nueva Córdoba" className="pl-9" />
                </div>
                <p className="text-xs text-muted-foreground">Ingresá la dirección completa para mayor precisión</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="land-area">m² terreno</Label>
                  <Input id="land-area" type="number" placeholder="350" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="built-area">m² cubiertos</Label>
                  <Input id="built-area" type="number" placeholder="85" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rooms">Ambientes</Label>
                  <Input id="rooms" type="number" placeholder="2" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Antigüedad (años)</Label>
                  <Input id="age" type="number" placeholder="5" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="condition">Estado</Label>
                <Select defaultValue="bueno">
                  <SelectTrigger id="condition">
                    <SelectValue placeholder="Seleccionar estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excelente">Excelente</SelectItem>
                    <SelectItem value="bueno">Bueno</SelectItem>
                    <SelectItem value="regular">Regular</SelectItem>
                    <SelectItem value="refaccionar">A refaccionar</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* IDECOR Data */}
              <div className="pt-4 border-t">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Zonificación</span>
                    <Badge variant="secondary" className="bg-secondary">
                      R2b - Residencial
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-muted-foreground">FOS</span>
                      <p className="font-medium">0.60</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">FOT</span>
                      <p className="font-medium">1.50</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Altura</span>
                      <p className="font-medium">12m</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-medium">Valor de suelo IDECOR</span>
                    <span className="text-sm font-semibold">ARS 124.500/m²</span>
                  </div>
                </div>
              </div>

              <Button className="w-full" size="lg">
                Correr tasación
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right side - Map and Results */}
        <div className="space-y-6">
          {/* Map placeholder */}
          <Card className="border-border">
            <CardContent className="p-0">
              <div className="aspect-[4/3] bg-secondary/30 rounded-lg overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Vista de mapa</p>
                    <p className="text-xs text-muted-foreground mt-1">con radios de comparables</p>
                  </div>
                </div>
                {/* Simulated map elements */}
                <div className="absolute top-4 left-4 bg-card p-2 rounded shadow-sm text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-accent"></div>
                    <span>250m</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-3 h-3 rounded-full bg-accent/60"></div>
                    <span>500m</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-3 h-3 rounded-full bg-accent/30"></div>
                    <span>1km</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Resultado de tasación</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Precio total estimado</p>
                  <p className="text-3xl font-semibold">ARS 41.242.000</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">$/m² estimado</p>
                  <p className="text-xl font-semibold">ARS 485.200</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Intervalo de confianza</p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">ARS 39.180.000 - ARS 43.304.000</p>
                    <Badge className="bg-accent/10 text-accent">94% confianza</Badge>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm font-medium mb-3">Factores clave</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-secondary">
                    Valor IDECOR
                  </Badge>
                  <Badge variant="secondary" className="bg-secondary">
                    Accesibilidad
                  </Badge>
                  <Badge variant="secondary" className="bg-secondary">
                    Densidad comercial
                  </Badge>
                  <Badge variant="secondary" className="bg-secondary">
                    Amenities
                  </Badge>
                </div>
              </div>

              <Button variant="outline" className="w-full bg-transparent">
                <Download className="mr-2 h-4 w-4" />
                Descargar reporte
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
