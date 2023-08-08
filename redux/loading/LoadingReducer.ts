import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Types
interface initialStateType {
  loading: boolean;
  location: string;
};

type loadingType = boolean;
type locationType = string;

const initialState: initialStateType = { loading: false, location: '' };

const loadingState: any = createSlice({
  name: 'Loading & Location',
  initialState,
  reducers: {
    // Set loading to true or false
    setLoading: (state, action: PayloadAction<loadingType>) => {
      state.loading = action.payload
    },
    
    // Set Location
    setLocation: (state, action: PayloadAction<locationType>) => {
      state.location = action.payload
    },
  }
});


export const { setLoading, setLocation } = loadingState.actions;
export default loadingState.reducer;