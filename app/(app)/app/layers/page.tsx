import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { MapPin, Download, LayersIcon } from "lucide-react"

const layerOptions = [
  { id: "land-value", label: "Valor de Suelo", color: "bg-blue-500" },
  { id: "zoning", label: "Zonificación", color: "bg-purple-500" },
  { id: "infrastructure", label: "Infraestructura", color: "bg-green-500" },
  { id: "demographics", label: "Demografía", color: "bg-orange-500" },
  { id: "pois", label: "POIs", color: "bg-pink-500" },
]

export default function LayersPage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight mb-1">Capas IDECOR</h1>
        <p className="text-sm text-muted-foreground">Visualizá datos georreferenciados de Córdoba</p>
      </div>

      <div className="relative">
        {/* Map */}
        <Card className="border-border">
          <CardContent className="p-0">
            <div className="h-[calc(100vh-220px)] bg-secondary/30 rounded-lg overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-3" />
                  <p className="text-lg text-muted-foreground font-medium">Mapa IDECOR</p>
                  <p className="text-sm text-muted-foreground mt-1">Córdoba Capital, Argentina</p>
                </div>
              </div>
              {/* Simulated grid overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div key={i} className="border border-muted"></div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Floating control panel */}
        <Card className="absolute top-4 right-4 w-80 border-border shadow-lg">
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <LayersIcon className="h-5 w-5 text-primary" />
                <h2 className="font-semibold">Control de capas</h2>
              </div>
            </div>

            {/* Layer toggles */}
            <div className="space-y-3">
              {layerOptions.map((layer) => (
                <div key={layer.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-sm ${layer.color}`}></div>
                    <Label htmlFor={layer.id} className="text-sm cursor-pointer">
                      {layer.label}
                    </Label>
                  </div>
                  <Switch id={layer.id} />
                </div>
              ))}
            </div>

            {/* Opacity control */}
            <div className="pt-2 space-y-2">
              <Label className="text-sm">Opacidad de capas</Label>
              <Slider defaultValue={[70]} max={100} step={1} className="w-full" />
            </div>

            {/* Legend */}
            <div className="pt-2 border-t">
              <Label className="text-sm font-medium mb-2 block">Leyenda - Valor de Suelo</Label>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-3 bg-blue-900 rounded-sm"></div>
                    <span>Alto</span>
                  </div>
                  <span className="text-muted-foreground">{">"} ARS 200k/m²</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-3 bg-blue-600 rounded-sm"></div>
                    <span>Medio-Alto</span>
                  </div>
                  <span className="text-muted-foreground">ARS 100-200k/m²</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-3 bg-blue-400 rounded-sm"></div>
                    <span>Medio</span>
                  </div>
                  <span className="text-muted-foreground">ARS 50-100k/m²</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-3 bg-blue-200 rounded-sm"></div>
                    <span>Bajo</span>
                  </div>
                  <span className="text-muted-foreground">{"<"} ARS 50k/m²</span>
                </div>
              </div>
            </div>

            {/* Export button */}
            <Button className="w-full bg-transparent" variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar snapshot
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
