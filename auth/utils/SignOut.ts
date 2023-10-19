import { signOut } from "next-auth/react";
import axios from "axios";


const SignOut = async () => {
  
  // Clear Session and Authorization
  delete axios.defaults.headers.common["Authorization"];
  sessionStorage.clear();
  return await signOut({redirect: true});
}

export default SignOut;