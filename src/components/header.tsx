"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { BookOpen,  Menu, X, Upload, User } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ">
      <div className="container mx-auto px-6">
        <div className="flex h-16 items-center justify-between">

          <div className="flex items-center gap-2">
            <div className="bg-muted p-2 rounded-lg">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold">Informatica</h1>
              <p className="text-xs text-muted-foreground">Ingeniería Informática</p>
            </div>
          </div>


          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="sm">
              Explorar
            </Button>
            <Button variant="ghost" size="sm">
              Categorías
            </Button>
            <Button variant="ghost" size="sm">
              <Upload className="w-4 h-4 mr-2" />
              Subir
            </Button>
            <Button variant="outline" size="sm">
              <User className="w-4 h-4 mr-2" />
              Ingresar
            </Button>
            <ThemeToggle />
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>


        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <nav className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start">
                Explorar
              </Button>
              <Button variant="ghost" className="justify-start">
                Categorías
              </Button>
              <Button variant="ghost" className="justify-start">
                <Upload className="w-4 h-4 mr-2" />
                Subir Material
              </Button>
              <Button variant="outline" className="justify-start">
                <User className="w-4 h-4 mr-2" />
                Ingresar
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
