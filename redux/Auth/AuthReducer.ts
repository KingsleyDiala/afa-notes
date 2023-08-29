import { createSlice, PayloadAction } from "@reduxjs/toolkit";


interface User {
  personalInfo?: {
    fullname: string;
    email: string;
    displayName: string;
    image: string;
    verified: boolean;
    personalNumber: string;
    role: string;
    personalAddress: {
      street: string;
      city: string;
      state: string
      zipCode: string
      country: string;
    };
    isActive: boolean;
    status: string;
    isTerminated: boolean;
    companyId: string;
    userId: string
    registration_date: string;
  };
  businessInfo?: {
    businessPhone: string;
    businessName: string;
    businessDomain: string;
    businessTaxId: string;
    businessAddress: {
      street: string;
      city: string;
      state: string
      zipCode: string
      country: string;
    };
    subscription: string;
    billingInformation: string;
  };
  users?: {}[];
}

interface initialStateProps {
  loggedInUser: User | null;
}
const initialState: initialStateProps = {
  loggedInUser: null
}

const userState = createSlice({
  name: 'User',
  initialState,
  reducers: {
    // Set logged in user
    setLoggedInUser: (state, action: PayloadAction<User>) => {
      state.loggedInUser = action.payload;
    }
  }
});

export default userState.reducer;
export const { setLoggedInUser } = userState.actions;