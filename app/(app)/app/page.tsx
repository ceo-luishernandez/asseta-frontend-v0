import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Activity, Clock, Shield, ArrowRight, ExternalLink } from "lucide-react"
import Link from "next/link"

// Sample data for Córdoba, Argentina
const kpiData = [
  {
    title: "$/m² Promedio",
    value: "ARS 485.200",
    trend: "+4.2%",
    icon: TrendingUp,
    trendUp: true,
  },
  {
    title: "Temperatura de Mercado",
    value: "Cálido",
    trend: "Activo",
    icon: Activity,
    trendUp: true,
  },
  {
    title: "Liquidez (días)",
    value: "87",
    trend: "-5 días",
    icon: Clock,
    trendUp: true,
  },
  {
    title: "Score de Confianza",
    value: "92%",
    trend: "Alto",
    icon: Shield,
    trendUp: true,
  },
]

const recentValuations = [
  {
    address: "Av. Colón 1234, Nueva Córdoba",
    type: "Departamento",
    area: 85,
    price: 41_242_000,
    confidence: 94,
  },
  {
    address: "Bv. San Juan 567, Centro",
    type: "Departamento",
    area: 62,
    price: 30_082_400,
    confidence: 89,
  },
  {
    address: "Los Plátanos 890, Cerro de las Rosas",
    type: "Casa",
    area: 180,
    price: 87_336_000,
    confidence: 91,
  },
  {
    address: "Av. Richieri 2345, Nueva Córdoba",
    type: "Lote",
    area: 350,
    price: 169_820_000,
    confidence: 87,
  },
  {
    address: "Rafael Núñez 456, Jardín",
    type: "Departamento",
    area: 95,
    price: 46_094_000,
    confidence: 93,
  },
]

const activeProjects = [
  {
    name: "Torre Nueva Córdoba",
    location: "Nueva Córdoba",
    type: "Departamentos",
    units: 45,
    roi: 18.5,
    irr: 22.3,
    risk: "Bajo",
  },
  {
    name: "Barrio Cerrado Mendiolaza",
    location: "Mendiolaza",
    type: "Lotes",
    units: 120,
    roi: 24.8,
    irr: 28.1,
    risk: "Medio",
  },
  {
    name: "Complejo Comercial Avenida",
    location: "Centro",
    type: "Locales",
    units: 18,
    roi: 16.2,
    irr: 19.4,
    risk: "Bajo",
  },
]

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
  }).format(value)
}

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold tracking-tight mb-2">ASSETA</h1>
        <p className="text-muted-foreground">Decisiones inmobiliarias con datos.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi) => (
          <Card key={kpi.title} className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <kpi.icon className="h-5 w-5 text-muted-foreground" />
                <Badge variant={kpi.trendUp ? "default" : "secondary"} className="text-xs bg-accent/10 text-accent">
                  {kpi.trend}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">{kpi.title}</p>
                <p className="text-2xl font-semibold">{kpi.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Valuations */}
        <Card className="lg:col-span-2 border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Tasaciones recientes</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/app/valuation">
                Ver todas <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentValuations.map((valuation, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors border border-transparent hover:border-border"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{valuation.address}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-muted-foreground">{valuation.type}</span>
                      <span className="text-xs text-muted-foreground">{valuation.area} m²</span>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="font-semibold text-sm">{formatCurrency(valuation.price)}</p>
                    <Badge
                      variant="secondary"
                      className={`text-xs mt-1 ${
                        valuation.confidence >= 90
                          ? "bg-accent/10 text-accent"
                          : valuation.confidence >= 85
                            ? "bg-yellow-500/10 text-yellow-700"
                            : "bg-orange-500/10 text-orange-700"
                      }`}
                    >
                      {valuation.confidence}% confianza
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Trend Chart Placeholder */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Tendencia 12 meses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-square flex items-center justify-center bg-secondary/30 rounded-lg">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Gráfico de tendencia</p>
                <p className="text-xs text-muted-foreground mt-1">$/m² promedio</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Projects */}
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Proyectos activos</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/app/projects">
              Ver todos <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeProjects.map((project, index) => (
              <div key={index} className="p-4 rounded-lg border border-border hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm mb-1">{project.name}</h3>
                    <p className="text-xs text-muted-foreground">{project.location}</p>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`text-xs ${
                      project.risk === "Bajo"
                        ? "bg-accent/10 text-accent"
                        : project.risk === "Medio"
                          ? "bg-yellow-500/10 text-yellow-700"
                          : "bg-red-500/10 text-red-700"
                    }`}
                  >
                    {project.risk}
                  </Badge>
                </div>
                <div className="space-y-2 mb-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Tipo</span>
                    <span className="font-medium">{project.type}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Unidades</span>
                    <span className="font-medium">{project.units}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">ROI</span>
                    <span className="font-medium text-accent">{project.roi}%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">IRR</span>
                    <span className="font-medium text-accent">{project.irr}%</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                  <Link href={`/app/projects/${index + 1}`}>
                    Ver detalles <ExternalLink className="ml-2 h-3 w-3" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
