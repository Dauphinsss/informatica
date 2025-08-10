// src/lib/authOptions.ts
import { prisma } from "@/lib/prisma";
import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { Session } from "next-auth";
import { User } from "next-auth";

declare module "next-auth" {
  interface Session {
    user?: {
      id?: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      username?: string | null;
      isAdmin?: boolean;
    };
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user }: { user: User }) {
      const existingUser = await prisma.usuario.findUnique({
        where: { email: user.email! },
      });

      if (!existingUser) {
        await prisma.usuario.create({
          data: {
            email: user.email!,
            name: user.name!,
            image: user.image,
          },
        });
      }

      return true;
    },

    async session({ session }: { session: Session }) {
      if (!session.user?.email) return session;

      const dbUser = await prisma.usuario.findUnique({
        where: { email: session.user.email },
      });

      if (session.user && dbUser) {
        session.user.id = dbUser.id;
        session.user.username = dbUser.username;
        session.user.isAdmin = dbUser.isAdmin;
      }

      return session;
    },
  },
  secret: process.env.AUTH_SECRET,
};
