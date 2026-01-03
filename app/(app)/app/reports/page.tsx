import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { FileText, Download, Clock } from "lucide-react"

const generatedReports = [
  {
    id: 1,
    name: "Reporte Torre Nueva Córdoba - Completo",
    project: "Torre Nueva Córdoba",
    date: "15/01/2025",
    status: "Completado",
  },
  {
    id: 2,
    name: "Análisis de mercado - Barrio Cerrado",
    project: "Barrio Cerrado Mendiolaza",
    date: "10/01/2025",
    status: "Completado",
  },
  {
    id: 3,
    name: "Reporte financiero - Complejo Comercial",
    project: "Complejo Comercial Avenida",
    date: "08/01/2025",
    status: "Procesando",
  },
]

function getStatusBadgeClass(status: string) {
  switch (status) {
    case "Completado":
      return "bg-accent/10 text-accent"
    case "Procesando":
      return "bg-yellow-500/10 text-yellow-700"
    case "Error":
      return "bg-red-500/10 text-red-700"
    default:
      return "bg-secondary"
  }
}

export default function ReportsPage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight mb-1">Reportes</h1>
        <p className="text-sm text-muted-foreground">Generá reportes personalizados para tus proyectos</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Builder */}
        <Card className="lg:col-span-1 border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Crear reporte</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="report-project">Proyecto</Label>
              <Select>
                <SelectTrigger id="report-project">
                  <SelectValue placeholder="Seleccionar proyecto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Torre Nueva Córdoba</SelectItem>
                  <SelectItem value="2">Barrio Cerrado Mendiolaza</SelectItem>
                  <SelectItem value="3">Complejo Comercial Avenida</SelectItem>
                  <SelectItem value="4">Residencial Río Ceballos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3 pt-2">
              <Label>Secciones a incluir</Label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="section-valuation" defaultChecked />
                  <label
                    htmlFor="section-valuation"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    Tasación
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="section-comparables" defaultChecked />
                  <label
                    htmlFor="section-comparables"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    Comparables
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="section-zoning" defaultChecked />
                  <label
                    htmlFor="section-zoning"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    Zonificación
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="section-layers" />
                  <label
                    htmlFor="section-layers"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    Capas IDECOR
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="section-financials" />
                  <label
                    htmlFor="section-financials"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    Análisis financiero
                  </label>
                </div>
              </div>
            </div>

            <Button className="w-full mt-4">
              <FileText className="mr-2 h-4 w-4" />
              Generar PDF
            </Button>
          </CardContent>
        </Card>

        {/* Generated Reports List */}
        <Card className="lg:col-span-2 border-border">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Reportes generados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {generatedReports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <FileText className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm truncate">{report.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{report.project}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{report.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <Badge variant="secondary" className={`text-xs ${getStatusBadgeClass(report.status)}`}>
                      {report.status}
                    </Badge>
                    {report.status === "Completado" && (
                      <Button size="sm" variant="ghost">
                        <Download className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
