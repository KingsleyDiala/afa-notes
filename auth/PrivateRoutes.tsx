import React from "react";
import { ApiCore } from "@/api/helpers/apiCore";
import { usePathname, redirect } from "next/navigation";
import { useUser } from "@/helpers/hooks";

// Instantiate ApiCore
const api = new ApiCore();

// Types
interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoutes = ({ children }: PrivateRouteProps) => {
  const [loggedInUser] = useUser();
  
  if (api.isUserAuthenticated() === false) {
    return redirect('/login');
  }

  // Check if user is has permitted Role
  // if (loggedInUser && loggedInUser.role != 'Admin') {
  //   return redirect('/');
  // };

  return <div>{children}</div>;
};

export default PrivateRoutes;