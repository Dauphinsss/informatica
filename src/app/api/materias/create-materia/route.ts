import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, description, nivel } = body;

    if (!name || name.trim().length < 3) {
      return NextResponse.json(
        { error: "Name is required and must be at least 3 characters long." },
        { status: 400 }
      );  
    }

    const materia = await prisma.materia.create({
      data: {
        name,
        description,
        nivel,
      },
    });

    return NextResponse.json(materia, { status: 201 });
  } catch (error) {
    console.error("Error al crear la materia", error);
    return NextResponse.json(
      { error: "Error interno" },
      { status: 500 }
    );
  }
}
