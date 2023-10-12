"use client";
import axios from "axios";
// Hooks
import { useSession } from "next-auth/react";

// components
import { useRedux } from "@/helpers/hooks";

// Helpers
import { ApiCore } from "@/helpers/api/apiCore";
import { setLoggedInUser } from "@/redux/Auth/AuthReducer";

const api = new ApiCore();
export { api };

import React, { ReactNode } from "react";

const FetchApi = ({ children }: { children: ReactNode }) => {
  getUserInfo();

  return <>{children}</>;
};

export default FetchApi;

async function getUserInfo() {
  const { dispatch } = useRedux();
  const session: any = useSession();
  // RefreshToken for communication with api
  const refreshToken = session.data?.user.refreshToken;

  // Set Authorization token
  axios.defaults.headers.common['Authorization'] = `Bearer ${refreshToken}`;
  // GET USER INFO AND STORE ON REDUX
  const token: string = session.data?.user.apiToken;
  const url: string = `https://api.afanotes.com/api/v1/auth/user`;

  const response: any = token && url && (await api.get(url, {}));

  response && dispatch(setLoggedInUser(response.data));

  return response && response.data;
}
