"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SubjectCard } from "./subject-card";
import { SubjectFormDialog } from "./subject-form-dialog";

export enum Nivel {
  A = "A",
  B = "B",
  C = "C",
  D = "D",
  E = "E",
  F = "F",
  G = "G",
  H = "H",
  I = "I",
}

export interface Subject {
  id: number;
  name: string;
  description: string | null;
  nivel: Nivel;
  createdAt: string;
  updatedAt: string;
  materialsCount: number;
}

export function Materias() {
  const [subjects, setSubjects] = useState<Subject[]>([
    {
      id: 1,
      name: "Cálculo I",
      description: "Introducción al cálculo diferencial e integral",
      nivel: Nivel.A,
      createdAt: "2024-01-10T10:00:00Z",
      updatedAt: "2024-01-15T14:30:00Z",
      materialsCount: 15,
    },
    {
      id: 2,
      name: "Física II",
      description: "Electromagnetismo y ondas",
      nivel: Nivel.C,
      createdAt: "2024-01-12T09:15:00Z",
      updatedAt: "2024-01-16T11:20:00Z",
      materialsCount: 8,
    },
    {
      id: 3,
      name: "Historia del Arte",
      description: null,
      nivel: Nivel.B,
      createdAt: "2024-01-14T16:45:00Z",
      updatedAt: "2024-01-14T16:45:00Z",
      materialsCount: 0,
    },
    {
      id: 4,
      name: "Programación Avanzada",
      description: "Algoritmos complejos y estructuras de datos avanzadas",
      nivel: Nivel.F,
      createdAt: "2024-01-08T13:20:00Z",
      updatedAt: "2024-01-18T09:10:00Z",
      materialsCount: 23,
    },
    {
      id: 5,
      name: "Química Orgánica",
      description: "Estudio de compuestos orgánicos y sus reacciones",
      nivel: Nivel.C,
      createdAt: "2024-01-11T11:30:00Z",
      updatedAt: "2024-01-17T15:45:00Z",
      materialsCount: 0,
    },
    {
      id: 6,
      name: "Análisis Numérico",
      description:
        "Métodos numéricos para la resolución de problemas matemáticos",
      nivel: Nivel.D,
      createdAt: "2024-01-20T14:00:00Z",
      updatedAt: "2024-01-20T14:00:00Z",
      materialsCount: 12,
    },
    {
      id: 7,
      name: "Ingeniería de Software",
      description: "Procesos y metodologías para el desarrollo de software",
      nivel: Nivel.G,
      createdAt: "2024-01-22T10:30:00Z",
      updatedAt: "2024-01-22T10:30:00Z",
      materialsCount: 18,
    },
    {
      id: 8,
      name: "Inteligencia Artificial",
      description: "Desarrollo de sistemas inteligentes",
      nivel: Nivel.H,
      createdAt: "2024-01-25T09:00:00Z",
      updatedAt: "2024-01-25T09:00:00Z",
      materialsCount: 25,
    },
    {
      id: 9,
      name: "Bases de Datos Avanzadas",
      description: "Diseño e implementación de bases de datos complejas",
      nivel: Nivel.E,
      createdAt: "2024-01-28T16:00:00Z",
      updatedAt: "2024-01-28T16:00:00Z",
      materialsCount: 10,
    },
  ]);

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterLevel, setFilterLevel] = useState<string>("all");

  const handleCreateSubject = async (
    subjectData: Omit<
      Subject,
      "id" | "createdAt" | "updatedAt" | "materialsCount"
    >
  ) => {
    const newSubject: Subject = {
      ...subjectData,
      id: Math.max(...subjects.map((s) => s.id), 0) + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      materialsCount: 0,
    };
    console.log(newSubject);

    try {

      const res = await fetch("/api/materias/create-materia", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newSubject),
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error("Error creating subject:", errorData);
        return;
      }
    } catch (error) {
      console.error("Error creating subject:", error);
      return;
    }
    setSubjects([...subjects, newSubject]);
    setIsCreateDialogOpen(false);
  };

  const handleEditSubject = (
    subjectData: Omit<
      Subject,
      "id" | "createdAt" | "updatedAt" | "materialsCount"
    >
  ) => {
    if (!editingSubject) return;

    setSubjects(
      subjects.map((subject) =>
        subject.id === editingSubject.id
          ? {
              ...subject,
              ...subjectData,
              updatedAt: new Date().toISOString(),
            }
          : subject
      )
    );
    setEditingSubject(null);
  };

  const handleDeleteSubject = (subjectId: number) => {
    setSubjects(subjects.filter((subject) => subject.id !== subjectId));
  };

  const openEditDialog = (subject: Subject) => {
    setEditingSubject(subject);
  };

  const closeEditDialog = () => {
    setEditingSubject(null);
  };

  // Filtrar materias
  const filteredSubjects = subjects.filter((subject) => {
    const matchesSearch =
      subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (subject.description?.toLowerCase().includes(searchTerm.toLowerCase()) ??
        false);
    const matchesLevel = filterLevel === "all" || subject.nivel === filterLevel;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto w-full p-4 mt-14">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Gestión de Materias
            </h2>
            <p className="text-muted-foreground mt-1">
              Administra las materias del sistema educativo
            </p>
          </div>
          <div className="flex flex-col items-center ">
            <div className="text-2xl font-bold text-primary">
              {subjects.length}
            </div>
            <div className="text-xs text-muted-foreground">Total Materias</div>
          </div>
        </div>

        {/* Controles */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar materias..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filterLevel} onValueChange={setFilterLevel}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filtrar por nivel" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los niveles</SelectItem>
              <SelectItem value={Nivel.A}>Nivel A</SelectItem>
              <SelectItem value={Nivel.B}>Nivel B</SelectItem>
              <SelectItem value={Nivel.C}>Nivel C</SelectItem>
              <SelectItem value={Nivel.D}>Nivel D</SelectItem>
              <SelectItem value={Nivel.E}>Nivel E</SelectItem>
              <SelectItem value={Nivel.F}>Nivel F</SelectItem>
              <SelectItem value={Nivel.G}>Nivel G</SelectItem>
              <SelectItem value={Nivel.H}>Nivel H</SelectItem>
            </SelectContent>
          </Select>

          <Button
            onClick={() => setIsCreateDialogOpen(true)}
            className="w-full sm:w-auto"
          >
            <Plus className="h-4 w-4 mr-2" />
            Nueva Materia
          </Button>
        </div>
      </div>

      {/* Lista de materias */}
      {filteredSubjects.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-muted-foreground">
              {searchTerm || filterLevel !== "all"
                ? "No se encontraron materias con los filtros aplicados"
                : "No hay materias registradas"}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredSubjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              onEdit={openEditDialog}
              onDelete={handleDeleteSubject}
            />
          ))}
        </div>
      )}

      {/* Diálogos */}
      <SubjectFormDialog
        existingSubjects={subjects}
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSubmit={handleCreateSubject}
        title="Crear Nueva Materia"
        description="Completa los datos para crear una nueva materia"
      />

      {editingSubject && (
        <SubjectFormDialog
          open={!!editingSubject}
          onOpenChange={closeEditDialog}
          onSubmit={handleEditSubject}
          initialData={editingSubject}
          title="Editar Materia"
          description="Modifica los datos de la materia"
          existingSubjects={subjects}
        />
      )}
    </div>
  );
}
