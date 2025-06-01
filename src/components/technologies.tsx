import { Badge } from "@/components/ui/badge"

export function Technologies() {
  const technologies = [
    "JavaScript",
    "Python",
    "Java",
    "C++",
    "React",
    "Node.js",
    "TypeScript",
    "Go",
    "Rust",
    "Docker",
    "Kubernetes",
    "AWS",
    "MongoDB",
    "PostgreSQL",
    "Git",
    "Linux",
    "TensorFlow",
    "PyTorch",
    "Flutter",
    "React Native",
    "Unity",
    "Blockchain",
    "GraphQL",
    "Redis",
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Tecnologías que Dominamos</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Mantente actualizado con las herramientas y tecnologías más demandadas en la industria.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
          {technologies.map((tech, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="px-4 py-2 text-lg font-medium bg-gradient-to-r from-slate-100 to-slate-200 text-slate-800 hover:from-blue-100 hover:to-blue-200 hover:text-blue-800 transition-all duration-300 cursor-pointer"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  )
}
