'use client'
// Hooks
import { useSession } from "next-auth/react";
import { useEffect } from "react";

// components
import { useRedux } from "@/helpers/hooks";

// Helpers
import { ApiCore } from "@/api/helpers/apiCore";
import { setLoggedInUser } from "@/redux/Auth/AuthReducer";

const api = new ApiCore();
export { api };

import React, { ReactNode } from 'react'

const FetchApi = ({children}: {children:ReactNode}) => {
  
  useEffect(() => {
    getUserInfo();
  }, []);
  
  return (
    <>{children}</>
  )
}

export default FetchApi;

async function getUserInfo() {
  const {dispatch} = useRedux();
  const session: any = useSession();
  // GET USER INFO AND STORE ON REDUX
  const token: string = session.data?.user.apiToken;
  const url: string = `https://api.afanotes.com/api/v1/auth/user/${token}`;

  const response: any = token && url && await api.get(url, {});

  response && dispatch(setLoggedInUser(response.data));
  
  return response && response.data;
};
