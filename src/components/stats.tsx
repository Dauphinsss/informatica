export function Stats() {
  const stats = [
    { number: "2,500+", label: "Materiales", description: "disponibles" },
    { number: "15,000+", label: "Descargas", description: "este mes" },
    { number: "500+", label: "Contribuidores", description: "activos" },
    { number: "50+", label: "Materias", description: "cubiertas" },
  ]

  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Nuestra Biblioteca en Números</h2>
          <p className="text-xl text-muted-foreground">Creciendo cada día gracias a nuestra comunidad</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl font-bold mb-2">{stat.number}</div>
              <div className="text-xl font-semibold mb-1">{stat.label}</div>
              <div className="text-muted-foreground">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
