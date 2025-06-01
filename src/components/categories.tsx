import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Code,
  Database,
  Network,
  Shield,
  Brain,
  Smartphone,
  Globe,
  Settings,
  Calculator,
  BookOpen,
  Users,
  Gamepad2,
} from "lucide-react"

export function Categories() {
  const categories = [
    { icon: Code, name: "Programación", count: 156 },
    { icon: Database, name: "Bases de Datos", count: 89 },
    { icon: Network, name: "Redes", count: 67 },
    { icon: Shield, name: "Ciberseguridad", count: 45 },
    { icon: Brain, name: "Inteligencia Artificial", count: 78 },
    { icon: Smartphone, name: "Desarrollo Móvil", count: 52 },
    { icon: Globe, name: "Desarrollo Web", count: 134 },
    { icon: Settings, name: "Sistemas Operativos", count: 43 },
    { icon: Calculator, name: "Matemáticas", count: 91 },
    { icon: BookOpen, name: "Ingeniería de Software", count: 76 },
    { icon: Users, name: "Gestión de Proyectos", count: 38 },
    { icon: Gamepad2, name: "Desarrollo de Juegos", count: 29 },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Categorías de Materiales</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explora nuestra colección organizada por áreas de conocimiento.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="bg-muted w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <category.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold mb-2">{category.name}</h3>
                <Badge variant="secondary">{category.count} materiales</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
