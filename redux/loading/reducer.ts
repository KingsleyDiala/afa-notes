import { createSlice } from "@reduxjs/toolkit";

export interface initialStateType {
  loading: boolean;
}
const initialState: initialStateType = { loading: true };

const loadingState = createSlice({
  name: 'Loading',
  initialState,
  reducers: {
  }
})