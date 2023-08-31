import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { UsersType } from "@/types";
import { LoggedInUserType } from "@/types";

interface initialStateProps {
  loggedInUser: LoggedInUserType | null;
}
const initialState: initialStateProps = {
  loggedInUser: null
}

const userState = createSlice({
  name: 'User',
  initialState,
  reducers: {
    // Set logged in user
    setLoggedInUser: (state, action: PayloadAction<LoggedInUserType>) => {
      state.loggedInUser = action.payload;
    }
  }
});

export default userState.reducer;
export const { setLoggedInUser } = userState.actions;