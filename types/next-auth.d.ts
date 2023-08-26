

import { Profile, User } from "next-auth";

// Extend Profile interface with missing properties

interface CustomProfile extends Profile {
  email_verified?: boolean;
  // Add other properties as needed
}
interface CustomUser extends User {
  apiToken?: string;
  // Add other properties as needed
}

declare module "next-auth" {
  interface Profile{
    email_verified?: boolean;
  }
  interface User {
    apiToken?: string;
  }
};
