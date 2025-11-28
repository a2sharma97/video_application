import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { connectToDatabase } from "./db";

// in this file we put all the options that we want to for authentications like login with google, discord etc
export const authOptions: NextAuthOptions = {
     providers: [
    CredentialsProvider({
         name: "Credentials",
         credentials: {
            email: {label: "Email", type: "text"},
            password: {label: "Password", type: "password"}
        },
        async authorize(credentials) {
            if(!credentials?.email || !credentials?.password) {
                throw new Error("Missing email or password")
            }
            
            try {
                await connectToDatabase()
                const user = await User.findOne({email: credentials.email})
                if(!user) {
                    throw new Error("User not found")
                }
                const isValid = await bcrypt.compare(credentials.password, user.password)
                

                if(!isValid) {
                    throw new Error("Incorrect password")
                }

                return{
                    id: user._id.toString(),
                    email: user.email
                }

            } catch (error) {
                console.error("Auth error", error)
                throw error
            }
        }
    }),

    GithubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
    // ...add more providers here
    GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!
  })
  ],
  callbacks: {
    async jwt({token, user}) {
        if(user) {
            token.id = user.id
        }
        return token
    },
    async session({session, token}) {
        if(session.user) {
            session.user.id = token.id as string
        }
        return session
    }
  },
  pages: {
    signIn: "/login",
    error: "/login"
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60
  },
  secret: process.env.NEXTAUTH_SECRET

}
