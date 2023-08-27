import GithubProvider from 'next-auth/providers/github';
import Credentials from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { NextAuthOptions } from 'next-auth';
import { ApiCore } from '@/api/helpers/apiCore';
import { getSession } from 'next-auth/react';


const api = new ApiCore();

// Types
interface AuthResponse {
  success: boolean;
  user?: {};
  errorMessage?: string;
}

interface User {
  id: string;
  email: string;
  password: string;
}

const options: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      authorization: {
        params: {
          scope:
            "https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email",
        },
      },
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        token: {
          label: "token",
          type: "string",
        },
        otpCode: {
          label: "otpCode",
          type: "password",
        },
      },
      async authorize(credentials) {
        const response: any = await api.create(
          "/auth/account/otp/validate",
          credentials
        );
        if (response.status === 200) {
          const session = await getSession();
          const sessionData = {
            name: response.data.users[0].name,
            email: response.data.users[0].email,
            image: response.data.users[0].image,
          };
          if (session) {
            session.user = sessionData;
          }
          return {
            ...response.data,
            token: credentials?.token,
            // Include other user data properties as needed
          };
        } else {
          return null;
        }
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {

    // SIGN IN CALLBACK
    async signIn({ account, profile, user }) {
      return true
    },

    // JWT CALLBACK
    async jwt({ token, user, trigger, session, account, profile }) {

      if (account?.provider === "google" && profile) {
        const url = "https://api.afanotes.com/api/v1/auth/user/";
        // Data to server
        const data = {
          fullname: profile.name,
          email: profile.email,
          image: profile.image,
          isEmailVerified: profile.email_verified,
        };

        const response = await api.create(url, data);

        if (response.status === 200) {
          token.apiToken = response.data.token;
        } else {
          throw Error(`Problem contacting api Endpoint: ${url}`);
        }
      }

      if (account) {
        token.accessToken = account.access_token;
        token.isEmailVerified = profile?.email_verified
      }
      if (trigger === "update") {
        return { ...token, ...session.user };
      }

      if (user) {
        return { ...token, id: user.id, email: user.email, name: user.name };
      }

      return token;
    },

    // SESSION CALLBACK
    async session({ session, token, user }) {
      if (token) {
        session.user = {...user, ...session.user, ...token,};
      }
      return session;
    },
    // Other callbacks...
  },

  secret: process.env.NEXTAUTH_SECRET as string,
  debug: process.env.NODE_ENV === "development",
  pages: {
    signIn: "/login",
  },
};

export default options;