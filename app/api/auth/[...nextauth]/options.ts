import GithubProvider from 'next-auth/providers/github';
import Credentials from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { NextAuthOptions } from 'next-auth';
import config from '@/config';
import { ApiCore } from '@/api/helpers/apiCore';
import { setLoggedInUser } from '@/redux/Auth/AuthReducer';
import { useRedux } from '@/helpers/hooks';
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
    async jwt({ token, user, trigger, session }) {
      if (trigger === "update") {
        return { ...token, ...session.user };
      }

      if (user) {
        return { ...token, id: user.id, email: user.email, name: user.name };
      }

      return token;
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