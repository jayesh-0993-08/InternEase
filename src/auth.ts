import NextAuth, { type DefaultSession } from "next-auth"
import Google from "next-auth/providers/google"
import GitHub from "next-auth/providers/github"

declare module "next-auth" {
    interface Session {
        user: {
            role?: string
        } & DefaultSession["user"]
    }

    interface User {
        role?: string
    }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Google,
        GitHub
    ],
    pages: {
        signIn: "/login",
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user
            const isProtected = nextUrl.pathname.startsWith("/student") || nextUrl.pathname.startsWith("/recruiter")

            if (isProtected && !isLoggedIn) {
                return false
            }
            return true
        },
        async jwt({ token, user }) {
            if (user) {
                // For now, we default all users to 'student'
                token.role = "student"
            }
            return token
        },
        async session({ session, token }) {
            if (session?.user) {
                session.user.role = token.role as string || "student"
            }
            return session
        }
    }
})
