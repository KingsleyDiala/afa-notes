import { NextRequest, NextResponse } from "next/server";
import { getSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";

export async function authMiddleware(request: NextRequest, response: NextResponse) {
  const session = await getSession();
  const router = useRouter();
  const currentRoute = usePathname();

  if (currentRoute === '/dashboard') {
    if (!session) {
      router.push('/login');
    }
  }
  
  if (currentRoute === '/login' || currentRoute === '/signup') {
    if (session) {
      router.push('/dashboard');
    }
  }
};