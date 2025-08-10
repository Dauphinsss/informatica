import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const usernames = await prisma.usuario.findMany({
      select: { username: true },
    });

    return NextResponse.json(usernames.map(user => user.username));
  } catch (error) {
    console.error("Error fetching usernames:", error);
    return NextResponse.json({ error: "Failed to fetch usernames" }, { status: 500 });
  }
  
}
