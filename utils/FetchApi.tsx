"use client";
// Hooks
import { useSession } from "next-auth/react";
import React, { ReactNode } from "react";

// components
import { useRedux } from "@/helpers/hooks";
import SignOut from "@/auth/utils/SignOut";

// Helpers
import { ApiCore, setAuthorization } from "@/helpers/api/apiCore";
import { setLoggedInUser } from "@/redux/Auth/AuthReducer";

// import session type

const api = new ApiCore();
export {api};


const FetchApi = ({ children }: { children: ReactNode }) => {
  // get user session
  const session: any = useSession();
  const { dispatch } = useRedux();

  async function fetchUser() { 
    if (session.status === "authenticated") {
      const user = await getUserInfo(session);
      // Set user on redux
      dispatch(setLoggedInUser(user.data));
    }
  }

  fetchUser();
  return <>{children}</>;
};

export default FetchApi;

export async function getUserInfo(session: any) {
  // RefreshToken for communication with api
  const refreshToken: string = session.data?.user.refreshToken;
  // Set Authorization token
  setAuthorization(refreshToken);
  // GET USER INFO AND STORE ON REDUX
  const url: string = `https://api.afanotes.com/api/v1/auth/user`;
  // const url: string = `http://localhost:8080/api/v1/auth/user`;

  const response: any = refreshToken && url && (await api.get(url, {}));
  if (response === "Unauthorized") {
    SignOut();
  }

  return response && response.data;
}
