import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Types
type progressType = number;

interface initialStateProps {
  progress: progressType;
}
const initialState: initialStateProps = {
  progress: 1,
};

const SignUpProgress = createSlice({
  name: "Progress",
  initialState,
  reducers: {
    // Set Progress
    setProgress: (state, action: PayloadAction<progressType>) => {
      state.progress = action.payload;
    },
  },
});

export default SignUpProgress.reducer;
export const { setProgress } = SignUpProgress.actions;
