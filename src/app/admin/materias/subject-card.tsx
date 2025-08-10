"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Edit, Trash2, FileText, Calendar, Clock } from "lucide-react"
import { Nivel, Subject } from "./materias"

interface SubjectCardProps {
  subject: Subject
  onEdit: (subject: Subject) => void
  onDelete: (subjectId: number) => void
}

export function SubjectCard({ subject, onEdit, onDelete }: SubjectCardProps) {
  const getLevelBadge = (nivel: Nivel) => {
    const levelConfig: Record<Nivel, { label: string }> = {
      [Nivel.A]: { label: "Nivel A" },
      [Nivel.B]: { label: "Nivel B" },
      [Nivel.C]: { label: "Nivel C" },
      [Nivel.D]: { label: "Nivel D" },
      [Nivel.E]: { label: "Nivel E" },
      [Nivel.F]: { label: "Nivel F" },
      [Nivel.G]: { label: "Nivel G" },
      [Nivel.H]: { label: "Nivel H" },
      [Nivel.I]: { label: "Nivel I" },
    }

    const config = levelConfig[nivel] || { label: "Desconocido" }

    return (
      <Badge variant="outline" >
        {config.label}
      </Badge>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Card className="w-full hover:shadow-md transition-shadow">
      <CardContent >
        <div className="space-y-4">
          {/* Header con nombre y nivel */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div className="space-y-1">
              <h3 className="font-semibold text-lg">{subject.name}</h3>
              <div className="flex items-center gap-2">
                {getLevelBadge(subject.nivel)}
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  <span>{subject.materialsCount} materiales</span>
                </div>
              </div>
            </div>
          </div>

          {/* Descripción */}
          {subject.description && (
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">{subject.description}</p>
            </div>
          )}

          {/* Fechas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-3 w-3" />
              <span>Creado: {formatDate(subject.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3 w-3" />
              <span>Actualizado: {formatDateTime(subject.updatedAt)}</span>
            </div>
          </div>

          {/* Acciones */}
          <div className="flex flex-col sm:flex-row gap-2 pt-2 ">
            <Button variant="outline" onClick={() => onEdit(subject)} className="flex-1 sm:flex-none">
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>

            {subject.materialsCount === 0 ? (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="flex-1 sm:flex-none text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Eliminar
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="mx-4 max-w-md">
                  <AlertDialogHeader>
                    <AlertDialogTitle>¿Eliminar materia?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Esta acción eliminará permanentemente la materia {subject.name}. Esta acción no se puede
                      deshacer.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter className="flex-col sm:flex-row gap-2">
                    <AlertDialogCancel className="w-full sm:w-auto">Cancelar</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => onDelete(subject.id)}
                      className="w-full sm:w-auto bg-red-600 hover:bg-red-700"
                    >
                      Eliminar
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            ) : (
              <></>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
