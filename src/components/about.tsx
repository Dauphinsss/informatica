import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Download, Search } from "lucide-react"

export function About() {
  const features = [
    {
      icon: BookOpen,
      title: "Biblioteca Digital",
      description: "Acceso a miles de libros, papers y documentos académicos organizados por materia.",
    },
    {
      icon: Users,
      title: "Contribución Colaborativa",
      description: "Estudiantes y profesores pueden subir y compartir materiales de estudio.",
    },
    {
      icon: Download,
      title: "Descarga Gratuita",
      description: "Todos los materiales están disponibles para descarga sin restricciones.",
    },
    {
      icon: Search,
      title: "Búsqueda Avanzada",
      description: "Sistema de búsqueda por materia, autor, tipo de documento y palabras clave.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">¿Qué encontrarás aquí?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Una plataforma completa de recursos académicos diseñada para apoyar tu aprendizaje en ingeniería
            informática.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
