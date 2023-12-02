import GithubProvider from "next-auth/providers/github";
import Credentials from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { NextAuthOptions } from "next-auth";
import { ApiCore, setAuthorization } from "@/helpers/api/apiCore";
import { User } from "next-auth";



const api = new ApiCore();

// Types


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
          required: false,
        },
        name: {
          label: "user",
          type: "text",
          required: true
        },
        email: {
          label: 'email',
          type: 'string',
          required: true
        },
        image: {
          label: 'image',
          type: 'string',
          required: true,
        },
        id: {
          label: 'id',
          type: 'string',
          required: false,
        },
        refreshToken: {
          label: 'refreshToken',
          type: 'string',
          required: true,
        }
      },
      async authorize(credentials) {
        const user: User = {
          name: credentials?.name,
          email: credentials?.email,
          image: credentials?.image,
          apiToken: credentials?.token,
          refreshToken: credentials?.refreshToken,
        };
        console.log(user);
        return Promise.resolve(user);
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 7,
  },
  callbacks: {
    // SIGN IN CALLBACK
    async signIn({ account, profile, user }) {
      if (account?.provider === 'google') {
        return profile?.email_verified === true ? Promise.resolve(true) : Promise.resolve(false);
      } else if (account?.provider === 'credentials') {
        return Promise.resolve(true);
      } else {
        return Promise.resolve(false);
      }
    },

    // JWT CALLBACK
    async jwt({ token, user, trigger, session, account, profile }) {
      if (account?.provider === "google" && profile) {
        const url = process.env.GOOGLE_SSO_URL_ENDPOINT as string;
        // Data to server
        const data = {
          tokenId: account.id_token,
          issuer: account.provider,
        };

        const response = await api.create(url, data);

        if (response.status === 200) {
          // Set Authorization
          setAuthorization(response.data.accessToken);
          // Check if user has multiple workspaces
          if (!response.data.hasMultiple || response.data.hasMultiple) {
            // Get refreshToken
            const getRefreshToken = await api.create(
              "auth/login/final-verify",
              {
                userId: response.data.data[0].personalInfo?.userId,
                companyId: response.data.data[0].personalInfo?.companyId
              }
            );
            const refreshToken: string = getRefreshToken.data.refreshToken;

            if (refreshToken && account) {
              token.email = user.email;
              token.name = user.name;
              token.picture = user.image;
              token.apiToken = refreshToken;
              token.refreshToken = refreshToken;
            }
          }
        } else {
          throw Error(`Problem contacting api Endpoint: ${url}`);
        }
      }

      if (account?.provider === "credentials") {
        token.email = user.email;
        token.name = user.name;
        token.picture = user.image;
        token.apiToken = user.apiToken;
        token.refreshToken = user.refreshToken;
      }

      if (trigger === "update") {
        return { ...token, ...session.user };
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

  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
  pages: {
    signIn: "/login",
  },
};

export default options;
