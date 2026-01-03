import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, ExternalLink, Star } from "lucide-react"

const comparables = [
  {
    address: "Av. Colón 1240, Nueva Córdoba",
    price: 42_500_000,
    pricePerM2: 500_000,
    area: 85,
    rooms: 2,
    age: 3,
    date: "15/12/2024",
    source: "Zonaprop",
  },
  {
    address: "Bv. Illia 856, Nueva Córdoba",
    price: 39_800_000,
    pricePerM2: 468_235,
    area: 85,
    rooms: 2,
    age: 5,
    date: "10/12/2024",
    source: "Argenprop",
  },
  {
    address: "Av. Poeta Lugones 234, Nueva Córdoba",
    price: 44_200_000,
    pricePerM2: 520_000,
    area: 85,
    rooms: 3,
    age: 1,
    date: "08/12/2024",
    source: "Mercado Libre",
  },
  {
    address: "Obispo Trejo 567, Nueva Córdoba",
    price: 40_100_000,
    pricePerM2: 471_765,
    area: 85,
    rooms: 2,
    age: 4,
    date: "05/12/2024",
    source: "Zonaprop",
  },
  {
    address: "Bv. San Juan 789, Nueva Córdoba",
    price: 38_500_000,
    pricePerM2: 452_941,
    area: 85,
    rooms: 2,
    age: 7,
    date: "03/12/2024",
    source: "Argenprop",
  },
]

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
  }).format(value)
}

export default function ComparablesPage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight mb-1">Comparables</h1>
        <p className="text-sm text-muted-foreground">Encontrá propiedades similares en el mercado</p>
      </div>

      {/* Filters */}
      <Card className="mb-6 border-border">
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price-min" className="text-xs">
                Precio mín
              </Label>
              <Input id="price-min" type="number" placeholder="ARS 0" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price-max" className="text-xs">
                Precio máx
              </Label>
              <Input id="price-max" type="number" placeholder="Sin límite" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="area-min" className="text-xs">
                m² mín
              </Label>
              <Input id="area-min" type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="area-max" className="text-xs">
                m² máx
              </Label>
              <Input id="area-max" type="number" placeholder="Sin límite" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type" className="text-xs">
                Tipo
              </Label>
              <Select>
                <SelectTrigger id="type">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="lote">Lote</SelectItem>
                  <SelectItem value="departamento">Departamento</SelectItem>
                  <SelectItem value="casa">Casa</SelectItem>
                  <SelectItem value="comercial">Comercial</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rooms" className="text-xs">
                Ambientes
              </Label>
              <Select>
                <SelectTrigger id="rooms">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="distance" className="text-xs">
                Distancia
              </Label>
              <Select defaultValue="1000">
                <SelectTrigger id="distance">
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="250">250m</SelectItem>
                  <SelectItem value="500">500m</SelectItem>
                  <SelectItem value="1000">1km</SelectItem>
                  <SelectItem value="2000">2km</SelectItem>
                  <SelectItem value="5000">5km</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button>Aplicar filtros</Button>
            <Button variant="outline" className="bg-transparent">
              Limpiar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Two panel layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Map */}
        <Card className="border-border">
          <CardContent className="p-0">
            <div className="aspect-[4/3] bg-secondary/30 rounded-lg overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Mapa de comparables</p>
                  <p className="text-xs text-muted-foreground mt-1">Nueva Córdoba, Córdoba</p>
                </div>
              </div>
              {/* Simulated pins */}
              <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-accent rounded-full border-2 border-white shadow"></div>
              <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-accent rounded-full border-2 border-white shadow"></div>
              <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-accent rounded-full border-2 border-white shadow"></div>
            </div>
          </CardContent>
        </Card>

        {/* List */}
        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
          {comparables.map((comp, index) => (
            <Card key={index} className="border-border hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  {/* Thumbnail */}
                  <div className="w-24 h-24 bg-secondary/50 rounded flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-muted-foreground" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate mb-1">{comp.address}</h3>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{comp.area} m²</span>
                          <span>•</span>
                          <span>{comp.rooms} amb</span>
                          <span>•</span>
                          <span>{comp.age} años</span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="ml-2 bg-secondary text-xs">
                        {comp.source}
                      </Badge>
                    </div>

                    <div className="space-y-1 mb-3">
                      <p className="text-lg font-semibold">{formatCurrency(comp.price)}</p>
                      <p className="text-xs text-muted-foreground">{formatCurrency(comp.pricePerM2)}/m²</p>
                      <p className="text-xs text-muted-foreground">Publicado: {comp.date}</p>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent text-xs">
                        <ExternalLink className="mr-1 h-3 w-3" />
                        Abrir
                      </Button>
                      <Button size="sm" className="flex-1 text-xs">
                        <Star className="mr-1 h-3 w-3" />
                        Usar como comparable
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
