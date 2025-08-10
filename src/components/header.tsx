"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Menu, X, Upload, User, CodeXml, Bell, LogOut, Home } from "lucide-react";
import { pressStart } from "@/app/fonts";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import AuthModal from "./ui/auth-modal";
import { signOut, useSession } from "next-auth/react";
import { ScrollArea } from "./ui/scroll-area";
import Link from "next/link";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session } = useSession();
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      title: "Nuevo material subido",
      message: "Se ha subido un nuevo PDF de Algoritmos",
      time: "Hace 5 min",
      read: false,
    },
    {
      id: "2",
      title: "Comentario en tu material",
      message: "Alguien comentó en tu material de Base de Datos",
      time: "Hace 1 hora",
      read: false,
    },
    {
      id: "3",
      title: "Material actualizado",
      message: "El material de Cálculo II ha sido actualizado",
      time: "Hace 2 horas",
      read: true,
    },
    {
      id: "4",
      title: "Material actuffdsalizado",
      message: "El material de Cálculo II ha sido actualizado",
      time: "Hace 2 horas",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = () => {
    signOut();
  };

  interface Notification {
    id: string;
    title: string;
    message: string;
    time: string;
    read: boolean;
  }

  const markAsRead = (id: string): void =>
    setNotifications((prev: Notification[]) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  return (
    <header className="fixed top-0 z-50 w-screen border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/50">
      <div className="mx-auto px-4">
        <div className="flex h-14 items-center justify-between md:p-4">
          <div className="flex items-center gap-2">
            <div className="bg-muted/50 p-2 rounded-lg">
              <CodeXml className="w-6 h-6 text-primary" />
            </div>
            <div className="hidden sm:block">
              <h1
                className={`text-sm font-bold tracking-tight ${pressStart.className}`}
              >
                Informática
              </h1>
              <p className="text-xs text-muted-foreground">
                Ingeniería Informática umss
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Materiales
            </Button>
            <Button variant="ghost" size="sm">
              Categorías
            </Button>
            <Button variant="ghost" size="sm">
              <Upload className="w-4 h-4 mr-2" /> Subir
            </Button>
            <Link href="/">
              <Button variant="ghost" size="sm">
                <Home className="w-4 h-4 mr-2" /> Inicio
              </Button>
            </Link>

            {session?.user ? (
              <div className="flex items-center gap-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="sm" className="relative">
                      <Bell className="w-4 h-4" />
                      {unreadCount > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0  text-xs flex justify-center items-center rounded-full">
                          {unreadCount > 9 ? "9+" : unreadCount}
                        </Badge>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-0" align="end">
                    <div className="p-4 border-b">
                      <h3 className="font-semibold">Notificaciones</h3>
                    </div>
                    <ScrollArea className="h-80 ">
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          className={`p-4 border-b cursor-pointer hover:bg-muted/50 ${
                            !n.read ? "bg-background/50" : ""
                          }`}
                          onClick={() => markAsRead(n.id)}
                        >
                          <p className="font-medium text-sm">{n.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {n.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {n.time}
                          </p>
                        </div>
                      ))}
                    </ScrollArea>
                  </PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <div
                      className={`p-0.5 rounded-full cursor-pointer ${
                        session.user.isAdmin ? "border-2 border-primary/70" : ""
                      }`}
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={session?.user?.image || "/placeholder.svg"}
                          alt={session?.user?.name || "User Avatar"}
                        />
                      </Avatar>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent
                    align="end"
                    className="w-80 space-y-1 flex flex-col items-center"
                  >
                    <p className="text-sm font-medium px-2 text-center">
                      {session?.user?.email || "Usuario Anónimo"}
                    </p>
                    <p className="text-xs font-medium px-2 text-muted-foreground text-center">
                      {session?.user?.name || "Usuario Anónimo"}
                    </p>
                    <div
                      className={
                        session.user.isAdmin
                          ? `border-3 rounded-full border-primary/80 p-0.5 `
                          : "p-0.5 rounded-full"
                      }
                    >
                      <Avatar className="h-18 w-18 rounded-full ">
                        <AvatarImage
                          src={session?.user?.image || "/placeholder.svg"}
                          alt={session?.user?.name || "User Avatar"}
                        />
                      </Avatar>
                    </div>
                    <p className="text-lg font-medium px-2 text-center">
                      ¡Hola, {session?.user?.username || "Usuario"}!
                    </p>
                    <div className="border-t pt-1 space-y-1 w-full">
                      <Button
                        variant={"ghost"}
                        className="w-full justify-start text-sm"
                        size={"sm"}
                      >
                        <User className="w-4 h-4 mr-2" />
                        Perfil
                      </Button>
                      <Button
                        className="w-full justify-start text-sm"
                        variant={"ghost"}
                        size={"sm"}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Mis Materiales
                      </Button>
                      {session?.user?.isAdmin && (
                        <Link href="/admin">
                          <Button
                            className="w-full justify-start text-sm"
                            variant={"ghost"}
                            size={"sm"}
                          >
                            <CodeXml className="w-4 h-4 mr-2" />
                            Panel Admin
                          </Button>
                        </Link>
                      )}
                    </div>
                    <div className="border-t pt-1 w-full">
                      <Button
                        onClick={handleLogout}
                        className="w-full justify-start text-red-500 text-sm"
                        variant={"ghost"}
                        size={"sm"}
                      >
                        <LogOut className="w-4 h-4 mr-2" /> Cerrar Sesión
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            ) : (
              <AuthModal />
            )}

            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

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
                <Upload className="w-4 h-4 mr-2" /> Subir Material
              </Button>
              {session?.user ? (
                <>
                  <Button variant="ghost" className="justify-start">
                    <User className="w-4 h-4 mr-2" />
                    Mi Perfil
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start text-red-500"
                    onClick={handleLogout}
                  >
                    Cerrar Sesión
                  </Button>
                </>
              ) : (
                <Button variant="outline" className="justify-start">
                  <User className="w-4 h-4 mr-2" />
                  Ingresar
                </Button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
