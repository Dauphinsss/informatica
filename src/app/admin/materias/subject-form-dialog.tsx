"use client";

import type React from "react";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertCircle } from "lucide-react";
import { Nivel, Subject } from "./materias";

interface SubjectFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (
    data: Omit<Subject, "id" | "createdAt" | "updatedAt" | "materialsCount">
  ) => void;
  initialData?: Subject;
  title: string;
  description: string;
  existingSubjects: Subject[];
}

interface FormData {
  name: string;
  description: string;
  nivel: Nivel | "";
}

interface FormErrors {
  name?: string;
  nivel?: string;
}

export function SubjectFormDialog({
  open,
  onOpenChange,
  onSubmit,
  initialData,
  title,
  description,
  existingSubjects,
}: SubjectFormDialogProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    description: "",
    nivel: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [nameExists, setNameExists] = useState(false);

  // Cargar datos iniciales cuando se abre el diálogo
  useEffect(() => {
    if (open) {
      if (initialData) {
        setFormData({
          name: initialData.name,
          description: initialData.description || "",
          nivel: initialData.nivel,
        });
      } else {
        setFormData({
          name: "",
          description: "",
          nivel: "",
        });
      }
      setErrors({});
      setNameExists(false);
    }
  }, [open, initialData]);

  // Validación en tiempo real del nombre
  useEffect(() => {
    if (formData.name.trim()) {
      const trimmedName = formData.name.trim().toLowerCase();
      const exists = existingSubjects.some((subject) => {
        // Si estamos editando, excluir la materia actual de la verificación
        if (initialData && subject.id === initialData.id) {
          return false;
        }
        return subject.name.toLowerCase() === trimmedName;
      });
      setNameExists(exists);
    } else {
      setNameExists(false);
    }
  }, [formData.name, existingSubjects, initialData]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "El nombre debe tener al menos 3 caracteres";
    } else if (formData.name.trim().length > 100) {
      newErrors.name = "El nombre no puede exceder 100 caracteres";
    } else if (nameExists) {
      newErrors.name = "Ya existe una materia con este nombre";
    }

    if (!formData.nivel) {
      newErrors.nivel = "El nivel es requerido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Verificar si el formulario está completo y válido
  const isFormValid = (): boolean => {
    return (
      formData.name.trim().length >= 3 &&
      formData.name.trim().length <= 100 &&
      !nameExists &&
      formData.nivel !== "" &&
      !isSubmitting
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simular delay de API
      await new Promise((resolve) => setTimeout(resolve, 500));

      onSubmit({
        name: formData.name.trim(),
        description: formData.description.trim() || null,
        nivel: formData.nivel as Nivel,
      });

      onOpenChange(false);
    } catch (error) {
      console.error("Error al guardar materia:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value;
    setFormData({ ...formData, name: newName });

    // Limpiar error de nombre si el usuario está escribiendo
    if (errors.name && newName.trim().length >= 3) {
      setErrors({ ...errors, name: undefined });
    }
  };

  const handleNivelChange = (value: string) => {
    setFormData({ ...formData, nivel: value as Nivel });

    // Limpiar error de nivel
    if (errors.nivel) {
      setErrors({ ...errors, nivel: undefined });
    }
  };


  const getNameValidationMessage = () => {
    if (!formData.name.trim()) return null;

    if (formData.name.trim().length < 3) {
      return "Mínimo 3 caracteres";
    }

    if (nameExists) {
      return "Ya existe una materia con este nombre";
    }

    return null;
  };

  const hasNameError = () => {
    return (
      formData.name.trim() && (formData.name.trim().length < 3 || nameExists)
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nombre */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Nombre <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="name"
                value={formData.name}
                onChange={handleNameChange}
                placeholder="Ej: Cálculo I"
                className={hasNameError() ? "border-red-500 pr-10" : ""}
              />
              
            </div>

            {/* Solo mostrar mensaje cuando hay error */}
            {hasNameError() && (
              <div className="flex items-center gap-2 text-sm text-red-600">
    
                {getNameValidationMessage()}
              </div>
            )}

            {/* Error de validación */}
            {errors.name && (
              <div className="flex items-center gap-2 text-sm text-red-600">
                <AlertCircle className="h-4 w-4" />
                {errors.name}
              </div>
            )}
          </div>

          {/* Nivel */}
          <div className="space-y-2">
            <Label htmlFor="nivel">
              Nivel <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.nivel} onValueChange={handleNivelChange}>
              <SelectTrigger
                className={`w-full ${errors.nivel ? "border-red-500" : ""}`}
              >
                <SelectValue placeholder="Selecciona un nivel" />
              </SelectTrigger>
              <SelectContent>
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

            {errors.nivel && (
              <div className="flex items-center gap-2 text-sm text-red-600">
                <AlertCircle className="h-4 w-4" />
                {errors.nivel}
              </div>
            )}
          </div>

          {/* Descripción */}
          <div className="space-y-2">
            <Label htmlFor="description">Descripción (opcional)</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Descripción detallada de la materia..."
              rows={3}
              maxLength={500}
            />
            <div className="text-xs text-muted-foreground text-right">
              {formData.description.length}/500 caracteres
            </div>
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="w-full sm:w-auto"
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="w-full sm:w-auto"
              disabled={!isFormValid()}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Guardando...
                </>
              ) : initialData ? (
                "Guardar Cambios"
              ) : (
                "Crear Materia"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
