import GithubProvider from 'next-auth/providers/github';
import Credentials from 'next-auth/providers/credentials';
import { NextAuthOptions } from 'next-auth';
import config from '@/config';
import { ApiCore } from '@/api/helpers/apiCore';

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
        email: {
          label: "Email",
          type: "string",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        const user: User = {
          id: "1234",
          email: "donbuski2@gmail.com",
          password: "welcome",
        };

        const userDB = await api.create('/auth/login', credentials)

        if (
          credentials?.email === user.email &&
          credentials?.password === user.password
        ) {
          return user;
        } else return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
};

export default options;