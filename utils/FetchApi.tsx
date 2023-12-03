"use client";
// Hooks
import { useSession } from "next-auth/react";

// components
import { useRedux } from "@/helpers/hooks";
import SignOut from "@/auth/utils/SignOut";

// Helpers
import { ApiCore, setAuthorization } from "@/helpers/api/apiCore";
import { setLoggedInUser } from "@/redux/Auth/AuthReducer";

// import session type

const api = new ApiCore();
export { api };

import React, { ReactNode } from "react";

const FetchApi = ({ children }: { children: ReactNode }) => {
  // get user session
  const session: any = useSession();
  if (session.status === "authenticated") {
    getUserInfo(session);
  }
  return <>{children}</>;
};

export default FetchApi;

export async function getUserInfo(session: any) {
  const { dispatch } = useRedux();
  // RefreshToken for communication with api
  const refreshToken: string = session.data?.user.refreshToken;
  // Set Authorization token
  setAuthorization(refreshToken);
  // GET USER INFO AND STORE ON REDUX
  const url: string = `https://api.afanotes.com/api/v1/auth/user`;

  const response: any = refreshToken && url && (await api.get(url, {}));

  if (response.status === 401) {
    SignOut();
  } else {
    response && dispatch(setLoggedInUser(response?.data?.data));
  }

  return response && response.data;
}
