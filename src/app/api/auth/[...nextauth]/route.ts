// src/app/api/auth/[...nextauth]/route.ts
import NextAuth, { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import db from '@/databases/current';

/** Extend NextAuth types */
declare module "next-auth" {
    interface User {
        id: string;
        role: string;
    }

    interface Session {
        user: {
            id: string;
            restaurantId?: number | null;
            role: string;
            name?: string | null;
            email?: string | null;
        };
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        role: string;
    }
}

export const authConfig: NextAuthOptions = {
    session: { strategy: "jwt" },

    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials, req) {
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                // 1️⃣ Detect domain
                const host = req?.headers?.host || "";
                const isMainDomain = host === "localhost:3000";
                const isTenantDomain = host.includes(".");

                // 2️⃣ Find user
                const user = await db.User.findOne({
                    where: { email: credentials.email },
                    raw: true,
                }) as any;

                if (!user) return null;

                // 3️⃣ Validate password
                const isValid = await bcrypt.compare(
                    credentials.password,
                    user.password
                );
                if (!isValid) return null;
                console.log(user,":::");
                
                // 4️⃣ DOMAIN ↔ ROLE RULES
                if (isMainDomain && user.role !== "superadmin") {
                    throw new Error("Only superadmin can login here");
                }

                if (isTenantDomain && user.role === "superadmin") {
                    throw new Error("Superadmin cannot login on tenant domain");
                }

                return {
                    id: user.id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role || "owner", // default owner
                    restaurantId: user.restaurantId || null,
                };
            }
        }),
    ],

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user && token) {
                session.user.id = token.id as string;
                session.user.role = token.role as string;
                session.user.restaurantId = token.restaurantId as number | null;
            }
            return session;
        },
    },

    pages: {
        signIn: "/login",
    },
    secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authConfig);

export { handler as GET, handler as POST };