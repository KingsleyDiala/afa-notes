import NextAuth from 'next-auth';
import options from './options';

const Authentication = NextAuth(options);

export { Authentication as GET, Authentication as POST };