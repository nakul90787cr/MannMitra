import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { getUserByEmail, verifyPassword } from "./users";

// Demo users for testing (in production, these would come from a database)
const DEMO_USERS = [
	{
		id: "demo-1",
		email: "demo@mannmitra.com",
		password: "demo123",
		name: "Demo User",
		username: "demo",
	},
	{
		id: "demo-2",
		email: "test@mannmitra.com",
		password: "test123",
		name: "Test User",
		username: "test",
	},
];

const providers: NextAuthOptions["providers"] = [];

// Add Google Provider with better error handling
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
	providers.push(
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET,
			authorization: {
				params: {
					prompt: "consent",
					access_type: "offline",
					response_type: "code"
				}
			}
		})
	);
} else {
	console.warn("Google OAuth credentials not found. Google sign-in will be disabled.");
	console.warn("Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in your .env.local file");
}

// Add Credentials Provider
providers.push(
	CredentialsProvider({
		name: "Credentials",
		credentials: {
			email: { label: "Email", type: "email" },
			password: { label: "Password", type: "password" },
		},
		async authorize(credentials) {
			if (!credentials?.email || !credentials?.password) {
				return null;
			}

			// First, try demo users
			const demoUser = DEMO_USERS.find(
				(u) => u.email === credentials.email && u.password === credentials.password
			);
			if (demoUser) {
				return {
					id: demoUser.id,
					email: demoUser.email,
					name: demoUser.name,
					username: demoUser.username,
				};
			}

			// Then try database users
			try {
				const user = await getUserByEmail(credentials.email);
				if (!user) {
					return null;
				}

				const isValid = await verifyPassword(user, credentials.password);
				if (!isValid) {
					return null;
				}

				return {
					id: user.id,
					email: user.email,
					name: user.name,
					username: user.username,
				};
			} catch (error) {
				// If database access fails, return null
				console.error("Auth error:", error);
				return null;
			}
		},
	})
);

export const authOptions: NextAuthOptions = {
	secret: process.env.NEXTAUTH_SECRET || "your-secret-key-change-in-production",
	session: {
		strategy: "jwt",
	},
	providers,
	callbacks: {
		async session({ session, token }) {
			if (session.user && token.sub) {
				(session.user as any).id = token.sub;
			}
			if (token.username) {
				(session.user as any).username = token.username;
			}
			return session;
		},
		async jwt({ token, user }) {
			if (user) {
				token.id = user.id;
				if ((user as any).username) {
					token.username = (user as any).username;
				}
			}
			return token;
		},
	},
	pages: {
		signIn: "/login",
	},
};


