import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { prisma } from "@/app/lib/prisma";

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
      allowDangerousEmailAccountLinking: false,
      profile(profile) {
        // Normalize Google profile
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
        } as any;
      },
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      const email = user?.email ?? "";
      const allowed = email.endsWith("@klh.edu.in");
      if (!allowed) return false;

      // Ensure user exists in our DB
      await prisma.user.upsert({
        where: { email },
        update: {
          name: user.name ?? undefined,
          image: (user as any).image ?? undefined,
        },
        create: {
          email,
          name: user.name ?? null,
          image: (user as any).image ?? null,
        },
      });
      return true;
    },
    async session({ session }) {
      // Attach our user id to session for convenience
      if (session.user?.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: session.user.email },
          select: { id: true },
        });
        (session as any).userId = dbUser?.id;
      }
      return session;
    },
  },
});


