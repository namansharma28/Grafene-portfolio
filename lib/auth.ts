import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

const DB_NAME = process.env.MONGODB_DB || "gravitas";

export const authOptions: NextAuthOptions = {
  providers: [
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            allowDangerousEmailAccountLinking: true,
          }),
        ]
      : []),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const client = await clientPromise;
        const db = client.db(DB_NAME);

        const user = await db.collection("users").findOne({
          email: credentials.email.toLowerCase().trim(),
        });

        if (!user) {
          return null;
        }

        if (!user.password) {
          const googleAccount = await db.collection("accounts").findOne({
            userId: user._id,
            provider: "google",
          });

          if (googleAccount) {
            throw new Error("GOOGLE_ACCOUNT_EXISTS");
          }

          return null;
        }

        if (!user.emailVerified) {
          throw new Error("Please verify your email address before signing in");
        }

        const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
        if (!isPasswordValid) {
          return null;
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role || "user",
        };
      },
    }),
  ],
  adapter: MongoDBAdapter(clientPromise, {
    databaseName: DB_NAME,
    collections: {
      Users: "users",
      Accounts: "accounts",
      Sessions: "sessions",
      VerificationTokens: "verification_tokens",
    },
  }),
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  cookies: {
    sessionToken: {
      name:
        process.env.NODE_ENV === "production"
          ? "__Secure-next-auth.session-token"
          : "next-auth.session-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
        domain:
          process.env.NODE_ENV === "production"
            ? process.env.NEXTAUTH_COOKIE_DOMAIN || ".grafene.in"
            : undefined,
      },
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const client = await clientPromise;
        const db = client.db(DB_NAME);

        const existingUser = await db.collection("users").findOne({
          email: user.email?.toLowerCase(),
        });

        if (existingUser) {
          await db.collection("users").updateOne(
            { email: user.email?.toLowerCase() },
            {
              $set: {
                emailVerified: new Date(),
                updatedAt: new Date(),
                ...((!existingUser.name || !existingUser.image) && {
                  name: user.name || existingUser.name,
                  image: user.image || existingUser.image,
                }),
              },
            }
          );
        }
      }
      return true;
    },
    async jwt({ token, user, account }) {
      if (account && user) {
        token.id = user.id;
        token.role = (user as { role?: string | null }).role || "user";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        session.user.role = token.role || "user";
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      try {
        const parsed = new URL(url);
        if (
          parsed.origin === baseUrl ||
          parsed.hostname.endsWith(".grafene.in") ||
          parsed.hostname === "grafene.in" ||
          parsed.hostname === "localhost"
        ) {
          return url;
        }
      } catch {
        // invalid URL
      }
      return baseUrl;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
