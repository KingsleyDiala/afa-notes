import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Types
type userType = [];

interface initialStateProps {
  user: userType;
}
const initialState: initialStateProps = {
  user: []
}

const userState = createSlice({
  name: 'User',
  initialState,
  reducers: {
    // Set logged in user
    setUser: (state, action: PayloadAction<userType>) => {
      state.user = action.payload;
    }
  }
});

export default userState.reducer;
export const { setUser } = userState.actions;