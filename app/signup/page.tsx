'use client'
import React from 'react';
import { Signup as SignupSection } from '@/components/Landing/sections';
import { ApiCore } from '@/api/helpers/apiCore';
import { redirect } from 'next/navigation';
import { useSession } from 'next-auth/react';

const Signup = () => {
  const session = useSession();
  // Instantiate Api
  const api = new ApiCore();

  if (session.status === 'authenticated') {
    return redirect('/dashboard');
  }

  return (
    <main>
      <SignupSection />
    </main>
  )
}

export default Signup;
