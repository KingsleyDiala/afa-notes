import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Types
export interface initialStateType {
  loading: boolean;
};

type payloadType = boolean;

const initialState: initialStateType = { loading: false };

const loadingState = createSlice({
  name: 'Loading',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<payloadType>) => {
      state.loading = action.payload
    }
  }
});


export const { setLoading } = loadingState.actions;
export default loadingState.reducer;