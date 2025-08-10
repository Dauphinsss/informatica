"use client";
import { Header } from "@/components/header";
import { Materias } from "./materias";

export default function SubjectsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <Materias />
    </div>
  );
}
