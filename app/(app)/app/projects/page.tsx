"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, ExternalLink, TrendingUp } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    id: 1,
    name: "Torre Nueva Córdoba",
    location: "Nueva Córdoba, Córdoba",
    type: "Departamentos",
    units: 45,
    estimatedArea: 3825,
    roi: 18.5,
    irr: 22.3,
    risk: "Bajo",
    status: "En análisis",
  },
  {
    id: 2,
    name: "Barrio Cerrado Mendiolaza",
    location: "Mendiolaza, Córdoba",
    type: "Lotes",
    units: 120,
    estimatedArea: 42000,
    roi: 24.8,
    irr: 28.1,
    risk: "Medio",
    status: "Aprobado",
  },
  {
    id: 3,
    name: "Complejo Comercial Avenida",
    location: "Centro, Córdoba",
    type: "Locales",
    units: 18,
    estimatedArea: 2160,
    roi: 16.2,
    irr: 19.4,
    risk: "Bajo",
    status: "En ejecución",
  },
  {
    id: 4,
    name: "Residencial Río Ceballos",
    location: "Río Ceballos, Córdoba",
    type: "Casas",
    units: 32,
    estimatedArea: 9600,
    roi: 21.3,
    irr: 25.7,
    risk: "Medio",
    status: "En análisis",
  },
]

function getRiskBadgeClass(risk: string) {
  switch (risk) {
    case "Bajo":
      return "bg-accent/10 text-accent"
    case "Medio":
      return "bg-yellow-500/10 text-yellow-700"
    case "Alto":
      return "bg-red-500/10 text-red-700"
    default:
      return "bg-secondary"
  }
}

function getStatusBadgeClass(status: string) {
  switch (status) {
    case "Aprobado":
      return "bg-green-500/10 text-green-700"
    case "En ejecución":
      return "bg-blue-500/10 text-blue-700"
    case "En análisis":
      return "bg-yellow-500/10 text-yellow-700"
    default:
      return "bg-secondary"
  }
}

export default function ProjectsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight mb-1">Proyectos</h1>
          <p className="text-sm text-muted-foreground">Gestioná tus proyectos inmobiliarios</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Crear proyecto
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Nuevo proyecto</DialogTitle>
              <DialogDescription>Completá los datos básicos del proyecto</DialogDescription>
            </DialogHeader>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="project-name">Nombre del proyecto</Label>
                <Input id="project-name" placeholder="Ej: Torre Nueva Córdoba" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="project-location">Ubicación</Label>
                  <Input id="project-location" placeholder="Barrio, Ciudad" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project-type">Producto objetivo</Label>
                  <Select>
                    <SelectTrigger id="project-type">
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lotes">Lotes</SelectItem>
                      <SelectItem value="departamentos">Departamentos</SelectItem>
                      <SelectItem value="casas">Casas</SelectItem>
                      <SelectItem value="locales">Locales</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="project-units">Cantidad de unidades</Label>
                  <Input id="project-units" type="number" placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project-area">m² totales estimados</Label>
                  <Input id="project-area" type="number" placeholder="0" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="project-description">Descripción</Label>
                <Textarea id="project-description" placeholder="Descripción breve del proyecto..." rows={3} />
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  Crear proyecto
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  className="flex-1 bg-transparent"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Projects Table */}
      <Card className="border-border">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-muted/30">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Nombre</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Ubicación</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Producto</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Unidades</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">m² Est.</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">ROI</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">IRR</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Riesgo</th>
                  <th className="text-center py-3 px-4 text-sm font-medium text-muted-foreground">Estado</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                    <td className="py-4 px-4">
                      <Link href={`/app/projects/${project.id}`} className="font-medium hover:text-accent">
                        {project.name}
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-sm text-muted-foreground">{project.location}</td>
                    <td className="py-4 px-4 text-sm">{project.type}</td>
                    <td className="py-4 px-4 text-sm text-right">{project.units}</td>
                    <td className="py-4 px-4 text-sm text-right">
                      {new Intl.NumberFormat("es-AR").format(project.estimatedArea)}
                    </td>
                    <td className="py-4 px-4 text-sm text-right">
                      <div className="flex items-center justify-end gap-1">
                        <TrendingUp className="h-3 w-3 text-accent" />
                        <span className="font-medium text-accent">{project.roi}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-right">
                      <div className="flex items-center justify-end gap-1">
                        <TrendingUp className="h-3 w-3 text-accent" />
                        <span className="font-medium text-accent">{project.irr}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <Badge variant="secondary" className={`text-xs ${getRiskBadgeClass(project.risk)}`}>
                        {project.risk}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <Badge variant="secondary" className={`text-xs ${getStatusBadgeClass(project.status)}`}>
                        {project.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/app/projects/${project.id}`}>
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Empty state (hidden when there are projects) */}
      {projects.length === 0 && (
        <Card className="border-border border-dashed">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">No tenés proyectos creados todavía</p>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Crear tu primer proyecto
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
