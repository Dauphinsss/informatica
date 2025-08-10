import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { username } = await req.json();

  const exists = await prisma.usuario.findUnique({ where: { username } });
  if (exists) {
    return NextResponse.json({ error: "Username taken" }, { status: 400 });
  }

  await prisma.usuario.update({
    where: { email: session.user.email },
    data: { username },
  });

  return NextResponse.json({ success: true });
}
