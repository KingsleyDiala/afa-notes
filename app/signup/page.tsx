
import React from 'react';
import { Signup as SignupSection } from '@/components/Landing/sections';
import { Metadata } from 'next';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: "Sign Up | AFA Notes",
  description: "Create new account.",
};

const Signup = async () => {

  const session = await getServerSession();

  // Redirect to dashboard if user in session
  if (session) redirect('/dashboard');

  return (
    <main>
      <SignupSection />
    </main>
  )
}

export default Signup;
