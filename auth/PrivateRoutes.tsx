import React, { useEffect } from "react";
import { ApiCore } from "@/api/helpers/apiCore";
import { usePathname, redirect } from "next/navigation";
import { useUser, useRedux } from "@/helpers/hooks";
import { setLocation } from "@/redux/loading/LoadingReducer";

// Instantiate ApiCore
const api = new ApiCore();

// Types
interface PrivateRouteProps {
  children: React.ReactNode;
};

const PrivateRoutes = ({ children }: PrivateRouteProps) => {
  const [loggedInUser] = useUser();
  const { dispatch, selector} = useRedux();
  

  if (api.isUserAuthenticated() === false) {
    dispatch(setLocation(usePathname()));
    redirect('/login');
  }

  // Check if user is has permitted Role
  // if (loggedInUser && loggedInUser.role != 'Admin') {
  //   return redirect('/');
  // };

  return <>{children}</>;
};

export default PrivateRoutes;