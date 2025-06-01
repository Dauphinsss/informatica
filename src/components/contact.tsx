import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MessageSquare, Upload, HelpCircle } from "lucide-react"

export function Contact() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">¿Necesitas Ayuda?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Estamos aquí para ayudarte a encontrar los materiales que necesitas o para recibir tus contribuciones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Card className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="bg-muted w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Subir Material</h3>
              <p className="text-sm text-muted-foreground mb-4">Comparte tus recursos con la comunidad</p>
              <Button size="sm" className="w-full">
                Contribuir
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="bg-muted w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Solicitar Material</h3>
              <p className="text-sm text-muted-foreground mb-4">¿No encuentras lo que buscas?</p>
              <Button size="sm" variant="outline" className="w-full">
                Solicitar
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="bg-muted w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Soporte</h3>
              <p className="text-sm text-muted-foreground mb-4">Ayuda técnica y consultas</p>
              <Button size="sm" variant="outline" className="w-full">
                Contactar
              </Button>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="bg-muted w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">Newsletter</h3>
              <p className="text-sm text-muted-foreground mb-4">Recibe nuevos materiales</p>
              <Button size="sm" variant="outline" className="w-full">
                Suscribirse
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            ¿Tienes preguntas? Escríbenos a <span className="font-medium">materiales@ingenieria.edu</span>
          </p>
        </div>
      </div>
    </section>
  )
}
