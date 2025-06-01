import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, Eye, Calendar } from "lucide-react"

export function Materials() {
  const materials = [
    {
      title: "Algoritmos y Estructuras de Datos",
      author: "Dr. Juan Pérez",
      type: "Libro",
      pages: 450,
      downloads: 1250,
      date: "2024-01-15",
      tags: ["Algoritmos", "Estructuras", "Programación"],
    },
    {
      title: "Introducción a las Bases de Datos",
      author: "Dra. María González",
      type: "Manual",
      pages: 320,
      downloads: 890,
      date: "2024-01-10",
      tags: ["SQL", "Bases de Datos", "Modelado"],
    },
    {
      title: "Redes de Computadoras - Guía Práctica",
      author: "Ing. Carlos Rodríguez",
      type: "Guía",
      pages: 280,
      downloads: 670,
      date: "2024-01-08",
      tags: ["Redes", "TCP/IP", "Protocolos"],
    },
    {
      title: "Programación Orientada a Objetos",
      author: "Prof. Ana Martínez",
      type: "Libro",
      pages: 380,
      downloads: 1100,
      date: "2024-01-05",
      tags: ["POO", "Java", "C++"],
    },
    {
      title: "Ingeniería de Software - Metodologías",
      author: "Dr. Luis Fernández",
      type: "Manual",
      pages: 520,
      downloads: 950,
      date: "2024-01-03",
      tags: ["Metodologías", "SCRUM", "Agile"],
    },
    {
      title: "Sistemas Operativos Modernos",
      author: "Dra. Carmen López",
      type: "Libro",
      pages: 600,
      downloads: 1350,
      date: "2024-01-01",
      tags: ["SO", "Linux", "Windows"],
    },
  ]

  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Materiales Destacados</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Los recursos más populares y actualizados de nuestra biblioteca digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {materials.map((material, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="bg-muted p-2 rounded">
                    <FileText className="w-5 h-5" />
                  </div>
                  <Badge variant="secondary">{material.type}</Badge>
                </div>
                <CardTitle className="text-lg leading-tight">{material.title}</CardTitle>
                <p className="text-sm text-muted-foreground">por {material.author}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{material.pages} páginas</span>
                    <span className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      {material.downloads}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {new Date(material.date).toLocaleDateString("es-ES")}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {material.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1">
                      <Download className="w-4 h-4 mr-1" />
                      Descargar
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            Ver Todos los Materiales
          </Button>
        </div>
      </div>
    </section>
  )
}
