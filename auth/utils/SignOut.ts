import { signOut } from "next-auth/react";
import axios from "axios";
import { toast } from "sonner";


const SignOut = async () => {
  // Display Toast Message
  toast.loading("Signing Out...", { duration: 10000 });
  // Clear Session and Authorization
  delete axios.defaults.headers.common["Authorization"];
  sessionStorage.clear();
  return await signOut({redirect: true});
}

export default SignOut;