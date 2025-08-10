import { Github, Linkedin, Instagram, CodeXml } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-background p-2 rounded-lg border">
                <CodeXml className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Informática</h3>
                <p className="text-sm text-muted-foreground">
                  Ingeniería Informática
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              La plataforma colaborativa de recursos académicos para estudiantes
              y profesores de ingeniería informática.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">
                <Github className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Linkedin className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Recursos */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Recursos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Explorar Materiales
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Categorías
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Materiales Populares
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Nuevos Materiales
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Subir Material
                </a>
              </li>
            </ul>
          </div>

          {/* Comunidad */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Comunidad</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Guías de Contribución
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Foro de Discusión
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Eventos
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Newsletter
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Mantente Actualizado</h4>
            <p className="text-sm text-muted-foreground">
              Recibe notificaciones sobre nuevos materiales y actualizaciones.
            </p>
            <div className="space-y-2">
              <Input placeholder="Tu email" type="email" />
              <Button size="sm" className="w-full">
                Suscribirse
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Al suscribirte, aceptas recibir emails de MaterialesIT. Puedes
              cancelar en cualquier momento.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-muted-foreground">
              <p>© {currentYear} Dauphinsss. Todos los derechos reservados.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-foreground transition-colors">
                  Términos de Uso
                </a>
                <a href="#" className="hover:text-foreground transition-colors">
                  Privacidad
                </a>
                <a href="#" className="hover:text-foreground transition-colors">
                  Cookies
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Hecho con ♥ para la carrera</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
