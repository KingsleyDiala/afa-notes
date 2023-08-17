import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Types
type userType = {};

interface initialStateProps {
  loggedInUser: userType;
}
const initialState: initialStateProps = {
  loggedInUser: {}
}

const userState = createSlice({
  name: 'User',
  initialState,
  reducers: {
    // Set logged in user
    setLoggedInUser: (state, action: PayloadAction<userType>) => {
      state.loggedInUser = action.payload;
    }
  }
});

export default userState.reducer;
export const { setLoggedInUser } = userState.actions;