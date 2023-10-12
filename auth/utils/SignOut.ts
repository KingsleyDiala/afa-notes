import { signOut } from "next-auth/react";
import axios from "axios";


const SignOut = async () => {
  
  // Clear Session
  axios.defaults.headers.common["Authorization"] = null;
  sessionStorage.clear();
  return await signOut({redirect: true});
}

export default SignOut;