import GithubProvider from 'next-auth/providers/github';
import Credentials from 'next-auth/providers/credentials';
import { NextAuthOptions } from 'next-auth';
import config from '@/config';
import { ApiCore } from '@/api/helpers/apiCore';
import { setLoggedInUser } from '@/redux/Auth/AuthReducer';
import { useRedux } from '@/helpers/hooks';
import { getSession } from 'next-auth/react';


const api = new ApiCore();


interface User {
  id: string;
  email: string;
  password: string;
}

const options: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: config.github_client_id,
      clientSecret: config.github_client_secret,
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
        try {
          const session = await getSession();
          const response: any = await api.create(
            "/auth/account/otp/validate",
            credentials
          );
          if (response.status === 200) {
            if (session?.user) {
              session.user.name = response.data.admin.name;
              session.user.email = response.data.admin.email;
              // Include other relevant properties from the response as needed
            }
            
            return {
              user: {
                id: response.data._id,
                name: response.data.admin.name,
                email: response.data.admin.email,
                // Include other user data properties as needed
              }
            };
          } else {
            return response; // Handle other response cases as needed
          }

        } catch (error) {
          console.error("Error during authorization:", error);
          return { error: "An error occurred during authorization" };
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET as string,
  debug: process.env.NODE_ENV === 'development',
  callbacks: {
    async session({session, token}) {
      session.user = token as any;

      return session;
    }
  },
  pages: {
    signIn: "/login",
  },
};

export default options;