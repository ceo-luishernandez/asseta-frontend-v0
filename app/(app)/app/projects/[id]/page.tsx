import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, FileText, DollarSign, Activity } from "lucide-react"
import Link from "next/link"

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link href="/app/projects" className="text-sm text-muted-foreground hover:text-foreground">
                Proyectos
              </Link>
              <span className="text-muted-foreground">/</span>
              <span className="text-sm font-medium">Torre Nueva Córdoba</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight">Torre Nueva Córdoba</h1>
            <p className="text-muted-foreground mt-1">Nueva Córdoba, Córdoba</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-accent/10 text-accent">Riesgo: Bajo</Badge>
            <Badge className="bg-yellow-500/10 text-yellow-700">En análisis</Badge>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-muted/30">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sites">Sitios</TabsTrigger>
          <TabsTrigger value="financials">Financieros</TabsTrigger>
          <TabsTrigger value="documents">Documentos</TabsTrigger>
          <TabsTrigger value="activity">Actividad</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Unidades</span>
                </div>
                <p className="text-2xl font-semibold">45</p>
                <p className="text-xs text-muted-foreground mt-1">Departamentos</p>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">m² Totales</span>
                </div>
                <p className="text-2xl font-semibold">3.825</p>
                <p className="text-xs text-muted-foreground mt-1">Estimados</p>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">ROI</span>
                </div>
                <p className="text-2xl font-semibold text-accent">18.5%</p>
                <p className="text-xs text-muted-foreground mt-1">Proyectado</p>
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">IRR</span>
                </div>
                <p className="text-2xl font-semibold text-accent">22.3%</p>
                <p className="text-xs text-muted-foreground mt-1">Proyectado</p>
              </CardContent>
            </Card>
          </div>

          {/* Description */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Descripción del proyecto</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Desarrollo de torre residencial de 45 unidades en el corazón de Nueva Córdoba. El proyecto contempla
                departamentos de 1, 2 y 3 dormitorios con amenities completos incluyendo gimnasio, piscina, sum y
                cocheras cubiertas. Ubicación estratégica con alta demanda de alquiler y excelente plusvalía.
              </p>
            </CardContent>
          </Card>

          {/* Map placeholder */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Ubicación</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-secondary/30 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Nueva Córdoba, Córdoba</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sites">
          <Card className="border-border">
            <CardContent className="py-12 text-center">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No hay sitios agregados todavía</p>
              <Button className="mt-4">Agregar sitio</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financials">
          <Card className="border-border">
            <CardContent className="py-12 text-center">
              <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">Análisis financiero en desarrollo</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card className="border-border">
            <CardContent className="py-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No hay documentos cargados</p>
              <Button className="mt-4">Subir documento</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card className="border-border">
            <CardContent className="p-6 space-y-4">
              {[
                { date: "15/01/2025", action: "Proyecto creado", user: "Juan Pérez" },
                { date: "14/01/2025", action: "Tasación agregada: Av. Colón 1234", user: "Sistema" },
                { date: "12/01/2025", action: "Análisis de comparables completado", user: "Sistema" },
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-4 pb-4 border-b last:border-0">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {activity.user} • {activity.date}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
