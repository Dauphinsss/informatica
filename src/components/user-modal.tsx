"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Check, X, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";

const MAX_USERNAME_LENGTH = 30;


export default function UserModal() {
  const [username, setUsername] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { data: session, status, update } = useSession();
  const [existingUsernames, setExistingUsernames] = useState<string[]>([]);

  const validateUsername = (value: string) => {
    // Validaciones básicas
    if (value.length < 3) {
      return "El nombre de usuario debe tener al menos 3 caracteres";
    }
    if (!/^[a-zA-Z0-9._]+$/.test(value)) {
      return "Solo se permiten letras, números, puntos y guiones bajos";
    }
    if (value.startsWith(".") || value.endsWith(".")) {
      return "No puede empezar o terminar con un punto";
    }
    if (value.includes("..")) {
      return "No se permiten puntos consecutivos";
    }
    return "";
  };

  const checkUsernameAvailability = async (value: string) => {
    setIsChecking(true);
    setIsAvailable(null);

    // Simulamos una llamada a la API
    await new Promise((resolve) => setTimeout(resolve, 800));

    const available = !existingUsernames.includes(value.toLowerCase());
    setIsAvailable(available);
    setIsChecking(false);
  };

  const fetchExistingUsernames = async () => {
  
    const response = await fetch("/api/user/get-usernames");
    if (response.ok) {
      const data= await response.json();
      setExistingUsernames(data);
    } else {
      console.error("Error al obtener usuarios existentes");
    }
  }

  useEffect(() => {
    fetchExistingUsernames();
    if (username.length === 0) {
      setIsAvailable(null);
      setError("");
      return;
    }

    const validationError = validateUsername(username);
    if (validationError) {
      setError(validationError);
      setIsAvailable(null);
      return;
    }

    setError("");
    const timeoutId = setTimeout(() => {
      checkUsernameAvailability(username);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [username]);

  useEffect(() => {
    if (status === "authenticated" && !session?.user?.username) {
      setIsOpen(true); // 👈 abre modal obligatorio
    }
  }, [session, status]);

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase().replace(/[^a-zA-Z0-9._]/g, "");
    if (value.length <= MAX_USERNAME_LENGTH) {
      setUsername(value);
    }
  };

  const handleCreateAccount = async () => {
    console.log("Creando cuenta con username:", username);
    const res = await fetch("/api/user/set-username", {
      method: "POST",
      body: JSON.stringify({ username }),
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      setIsOpen(false);
      await update({
        user: {
          username: username,
        },
      })
    } else {
      alert("Ese usuario ya está en uso.");
    }
  };

  const canCreate = username.length >= 3 && isAvailable === true && !error;

  return (
    <Dialog open={isOpen}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-md"
        
      >
        <DialogHeader className="text-center space-y-3">
          <DialogTitle className="text-2xl font-semibold">
            Elige tu nombre de usuario
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Puedes cambiarlo más tarde. Máximo {MAX_USERNAME_LENGTH} caracteres.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <div className="relative">
              <Input
                type="text"
                placeholder="nombre_de_usuario"
                value={username}
                onChange={handleUsernameChange}
                className="pr-10 text-center text-lg font-medium"
                autoFocus
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                {isChecking && (
                  <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                )}
                {!isChecking && isAvailable === true && (
                  <Check className="h-4 w-4 text-green-500" />
                )}
                {!isChecking && isAvailable === false && (
                  <X className="h-4 w-4 text-red-500" />
                )}
              </div>
            </div>

            <div className="flex justify-between items-center text-xs">
              <div className="flex-1">
                {error && <span className="text-red-500">{error}</span>}
                {!error && isChecking && username.length >= 3 && (
                  <span className="text-muted-foreground">
                    Verificando disponibilidad...
                  </span>
                )}
                {!error && !isChecking && isAvailable === true && (
                  <span className="text-green-600">
                    ✓ Nombre de usuario disponible
                  </span>
                )}
                {!error && !isChecking && isAvailable === false && (
                  <span className="text-red-500">
                    Este nombre de usuario no está disponible
                  </span>
                )}
              </div>
              <span
                className={`${
                  username.length === MAX_USERNAME_LENGTH
                    ? "text-red-500"
                    : "text-muted-foreground"
                }`}
              >
                {username.length}/{MAX_USERNAME_LENGTH}
              </span>
            </div>
          </div>

          <Button
            onClick={handleCreateAccount}
            disabled={!canCreate}
            className="w-full   font-semibold py-2"
            type="submit"
          >
            Crear cuenta
          </Button>

          
        </div>
      </DialogContent>
    </Dialog>
  );
}
