import GithubProvider from 'next-auth/providers/github';
import Credentials from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { NextAuthOptions } from 'next-auth';
import { ApiCore } from '@/api/helpers/apiCore';
import { getSession } from 'next-auth/react';
import Profile from '@/components/Dashboard/forms/profile';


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
          "/auth/validate-otp",
          credentials
        );
        // If otp code is valid return user
        if (response.status === 200) {
          return {
            name: response.data.data[0].personalInfo.fullname,
            email: response.data.data[0].personalInfo.email,
            image: response.data.data[0].personalInfo.image.imageURL,
            apiToken: credentials?.token,
            ...response.data,
            // Include other user data properties as needed
          };
        } else {
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24,
  },
  callbacks: {
    // SIGN IN CALLBACK
    async signIn({ account, profile, user }) {
      return true;
    },

    // JWT CALLBACK
    async jwt({ token, user, trigger, session, account, profile }) {
      if (account?.provider === "google" && profile) {
        const url = `${process.env.API_URL}/auth/sso`;
        // Data to server
        const data = {
          fullname: profile.name,
          email: profile.email,
          imageURL: profile.picture,
          isEmailVerified: profile.email_verified,
        };

        const response = await api.create(url, data);

        if (response.status === 200) {
          console.log("This is the object on success!", response.data);
          token.apiToken = response.data.token;
        } else {
          throw Error(`Problem contacting api Endpoint: ${url}`);
        }
      }

      if (account) {
        token.accessToken = account.access_token;
        token.isEmailVerified = profile?.email_verified;
        token.email = user.email;
        token.name = user.name;
        token.picture = user.image;
        token.apiToken = user.apiToken;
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
        session.user = { ...user, ...session.user, ...token };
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