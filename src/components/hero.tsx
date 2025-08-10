"use client";

import { pressStart } from "@/app/fonts";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Download,
  ChevronDown,
} from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [random, setRandom] = useState<number | null>(null);

  useEffect(() => {
    const value = Math.floor(Math.random() * 3) + 1;
    setRandom(value);
  }, []);

  if (random === null) return null;

  return (
    <section
      className="relative text-foreground overflow-hidden h-[100dvh] bg-cover bg-center"
      style={{ backgroundImage: `url(/fondo${random}.png)` }}
    >
      <div className=" z-10 mx-auto px-6 py-20 flex flex-col justify-center items-center h-full">
        <div className="min-h-[80vh] max-w-4xl mx-auto text-center items-center justify-center flex flex-col">
          <div className="flex justify-center gap-8 mb-8">
            <div className="bg-muted p-4 rounded-full">
              <BookOpen className="w-8 h-8" />
            </div>
            <div className="bg-muted p-4 rounded-full">
              <FileText className="w-8 h-8" />
            </div>
            <div className="bg-muted p-4 rounded-full">
              <Download className="w-8 h-8" />
            </div>
          </div>

          <h1
            className={`text-3xl md:text-7xl font-bold mb-6 leading-tight text-white ${pressStart.className}`}
          >
            <span className="block">Ingeniería Informática</span>
          </h1>

          <p className="text-lg md:text-2xl text-white/70 mb-10 max-w-3xl mx-auto leading-relaxed text-center">
            Esta obra digital ha sido creada por
            <Button
              variant="link"
              className="text-xl text-white md:text-2xl transition-all duration-200 font-normal border-white rounded-full px-4 py-2 hover:text-primary"
            >
              Marko&lt;3
            </Button>
            <br />
            ¡Disfrútala!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="px-8 py-4 text-lg rounded-full hover:scale-105 transition-all duration-200"
            >
              Explorar Materiales
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-4 text-lg rounded-full hover:scale-105 transition-all duration-200"
            >
              Subir Material
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <ChevronDown className="w-10 h-10 text-white animate-bounce" />
      </div>
    </section>
  );
}
