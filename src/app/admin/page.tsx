"use client";

import { Header } from "@/components/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Shield,
  BookOpen,
  Users,
  FileText,
  TrendingUp,
  Clock,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const stats = [
    {
      title: "Denuncias Pendientes",
      value: "12",
      description: "Requieren atención",
      icon: Shield,
      href: "/admin/reports",
    },
    {
      title: "Materias Activas",
      value: "45",
      description: "En el sistema",
      icon: BookOpen,
      href: "/admin/materias",
    },
    {
      title: "Usuarios Activos",
      value: "1,234",
      description: "En el sistema",
      icon: Users,
      href: "/admin/users",
    },
    {
      title: "Materiales",
      value: "567",
      description: "Total subidos",
      icon: FileText,
      href: "/admin/materials",
    },
  ];

  const recentActivity = [
    {
      id: 1,
      type: "report",
      message: "Nueva denuncia de material",
      time: "Hace 2 minutos",
      icon: Shield,
      color: "text-red-600",
    },
    {
      id: 2,
      type: "subject",
      message: "Materia creada: Física III",
      time: "Hace 1 hora",
      icon: BookOpen,
      color: "text-blue-600",
    },
    {
      id: 3,
      type: "user",
      message: "Usuario suspendido",
      time: "Hace 3 horas",
      icon: Users,
      color: "text-orange-600",
    },
    {
      id: 4,
      type: "material",
      message: "Material aprobado",
      time: "Hace 5 horas",
      icon: CheckCircle,
      color: "text-green-600",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <div className="space-y-6 p-4 md:p-6 max-w-6xl flex flex-col mx-auto mt-14">
        <div className="text-center md:text-left">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Panel de Administración
          </h1>
          <p className="text-muted-foreground mt-2">
            Bienvenido al panel de control administrativo
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Link key={stat.title} href={stat.href}>
              <Card className="hover:shadow-md transition-all duration-200 cursor-pointer hover:scale-105">
                <CardContent className=" md:py-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">
                        {stat.description}
                      </p>
                    </div>
                    <div className={`p-3 rounded-full bg-accent`}>
                      <stat.icon className={`h-6 w-6 text-primary`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Actividad Reciente
              </CardTitle>
              <CardDescription>Últimas acciones en el sistema</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center space-x-4 p-3 rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className={`p-2 rounded-full bg-accent`}>
                    <activity.icon className={`h-4 w-4 text-primary`} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Acciones Rápidas
              </CardTitle>
              <CardDescription>
                Tareas administrativas frecuentes
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1  gap-2">
              <Link href="/admin/materias">
                <div className="p-4 rounded-lg border hover:bg-accent transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-accent">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Gestionar Materias</p>
                      <p className="text-xs text-muted-foreground">
                        Crear, editar o eliminar materias
                      </p>
                    </div>
                  </div>
                </div>
              </Link>

              <Link href="/admin/reports">
                <div className="p-4 rounded-lg border hover:bg-accent transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-accent">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Revisar Denuncias</p>
                      <p className="text-xs text-muted-foreground">
                        Gestionar reportes pendientes
                      </p>
                    </div>
                  </div>
                </div>
              </Link>

              <div className="p-4 rounded-lg border hover:bg-accent transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-accent">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Gestionar Usuarios</p>
                    <p className="text-xs text-muted-foreground">
                      Administrar cuentas de usuarios
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
