import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, Shield, Brain, Smartphone, Cloud, Gamepad2 } from "lucide-react"

export function Specializations() {
  const specializations = [
    {
      icon: Globe,
      title: "Desarrollo Web",
      description: "Creación de aplicaciones web modernas, responsivas y escalables usando las últimas tecnologías.",
      technologies: ["React", "Node.js", "TypeScript", "Next.js"],
    },
    {
      icon: Shield,
      title: "Ciberseguridad",
      description: "Protección de sistemas y datos mediante técnicas avanzadas de seguridad informática.",
      technologies: ["Ethical Hacking", "Cryptography", "Network Security", "Forensics"],
    },
    {
      icon: Brain,
      title: "Inteligencia Artificial",
      description: "Desarrollo de sistemas inteligentes y algoritmos de machine learning.",
      technologies: ["Python", "TensorFlow", "PyTorch", "Computer Vision"],
    },
    {
      icon: Smartphone,
      title: "Desarrollo Móvil",
      description: "Creación de aplicaciones móviles nativas e híbridas para iOS y Android.",
      technologies: ["React Native", "Flutter", "Swift", "Kotlin"],
    },
    {
      icon: Cloud,
      title: "Cloud Computing",
      description: "Diseño e implementación de soluciones en la nube y arquitecturas distribuidas.",
      technologies: ["AWS", "Azure", "Docker", "Kubernetes"],
    },
    {
      icon: Gamepad2,
      title: "Desarrollo de Videojuegos",
      description: "Creación de experiencias interactivas y videojuegos usando motores modernos.",
      technologies: ["Unity", "Unreal Engine", "C#", "C++"],
    },
  ]

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Áreas de Especialización</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Explora las diferentes ramas de la ingeniería informática y encuentra tu pasión en el mundo de la
            tecnología.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specializations.map((spec, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-md">
              <CardHeader>
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <spec.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl text-slate-900">{spec.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 mb-4">{spec.description}</p>
                <div className="flex flex-wrap gap-2">
                  {spec.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
