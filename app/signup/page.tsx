'use client'
import React from 'react';
import { Signup as SignupSection } from '@/components/Landing/sections';
import { ApiCore } from '@/api/helpers/apiCore';
import { redirect } from 'next/navigation';

const Signup = () => {
  // Instantiate Api
  const api = new ApiCore();

  if (api.isUserAuthenticated() === true) {
    return redirect('/dashboard')
  }
  return (
    <main>
      <SignupSection />
    </main>
  )
}

export default Signup;
