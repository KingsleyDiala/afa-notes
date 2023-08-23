import { signOut } from "next-auth/react";


const SignOut = async () => {
  
  // Clear Session
  sessionStorage.clear();
  return await signOut({redirect: true});
}

export default SignOut;