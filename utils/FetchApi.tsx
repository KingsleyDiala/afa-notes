'use client'
import { useSession } from "next-auth/react";
import { ApiCore } from "@/api/helpers/apiCore";

const api = new ApiCore();
export { api };

import React, { ReactNode } from 'react'

const FetchApi = ({children}: {children:ReactNode}) => {
  getUserInfo();
  return (
    <>{children}</>
  )
}

export default FetchApi;

async function getUserInfo () {
  const session: any = useSession();
  // GET USER INFO AND STORE ON REDUX
  const token: string = session.data?.user.apiToken;
  const url: string = `https://api.afanotes.com/api/v1/auth/user/${token}`;

  const response: any = token && url && await api.get(url, {});

  console.log(response?.data);
  

};
