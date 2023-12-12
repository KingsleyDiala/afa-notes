

import { Profile, User } from "next-auth";

// Extend Profile interface with missing properties

interface CustomProfile extends Profile {
  email_verified?: boolean;
  picture?: string;
  // Add other properties as needed
}
interface CustomUser extends User {
  refreshToken?: string;
  apiToken?: string;
  data?: {
    personalInfo: {
      userId: string;
      fullname: string;
      email: string;
      displayName: string;
      image: {
        filename: string;
        profileId: string;
        imageURL: string;
        createdAt: string;
      };
    };
  }[];
  email?: string;
  image?: string;
  apiToken?: string;
  id?: string;
  // Add other properties as needed
}

declare module "next-auth" {
  interface Profile{
    email_verified?: boolean;
    picture?: string;
  }
  interface User {
    refreshToken?: string;
    apiToken?: string;
    data?: {
      personalInfo: {
        userId: string;
        fullname: string;
        email: string;
        displayName: string;
        image: {
          filename: string;
          profileId: string;
          imageURL: string;
          createdAt: string;
        };
      };
    }[];
    email?: string;
    image?: string;
    apiToken?: string;
    id?: string;
  }
};

declare global {
  interface Window {
    getpaidSetup: (config: any) => void;
  }
}

// ... rest of your code
