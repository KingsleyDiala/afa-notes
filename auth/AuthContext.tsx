import { useState, useEffect, useContext, createContext } from "react";
import { usePathname } from "next/navigation";
import { useRouter } from "next/router";

// Helper Functions
import { ApiCore } from "@/helpers/api/apiCore";
import {
  forgotPassword as forgotPasswordApi,
  login as loginApi,
  logout as logoutApi,
  signup as signupApi,
} from "@/helpers/api/auth";
import { useUser } from "@/helpers/hooks";

// Instantiate ApiCore
const api = new ApiCore();

// Defining user interface
interface User {
  username: string;
  id: string;
  token: string;
}

interface AuthContextData {
  user: User | null | undefined;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  logout: () => void;
  signup: (credential: { email: string }) => void;
  forgotPassword: (credentials: { email: string }) => void;
}

// Create Context
const AuthContext = createContext<AuthContextData>({} as AuthContextData);

// Create useAuth hook
export const useAuth = (): AuthContextData => {
  return useContext(AuthContext);
};

// Create Auth Provider for the dashboard
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>();
  const [loggedInUser] = useUser();

  // Extract User on app render
  useEffect(() => {
    const user:any = api.getLoggedInUser();
    if (user) setUser(user);
  }, []);

  // Implement Login
  const login = async (credentials: { email: string; password: string }) => {
    try {
      const user: any = await loginApi(credentials);
      const token: string = user.token;
      localStorage.setItem("token", token);
      setUser(user);
    } catch (error) {
      setUser(null);
      console.log(error);
    }
  };

  // Implement Logout
  const logout = async () => {
    logoutApi();
    localStorage.removeItem("token");
    setUser(null);
  };

  // Implement Signup
  const signup = async (credential: { email: string }) => {
    try {
      const user: any = await signupApi(credential);
      const token: string = user.token;
      localStorage.setItem("token", token);
      setUser(user);
    } catch (error) {
      setUser(null);
      console.log(error);
    }
  };

  // Implement Forgot password
  const forgotPassword = async (credential: { email: string }) => {
    try {
      forgotPasswordApi(credential);
    } catch (error) {
      setUser(null);
      console.log(error);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, signup, forgotPassword }}
    >
      {children}
    </AuthContext.Provider>
  );
};
