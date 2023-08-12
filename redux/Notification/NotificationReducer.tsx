import { createSlice, PayloadAction } from "@reduxjs/toolkit";


// Types
type success = { notify: boolean; title?: string; message: string };
type error = { notify: boolean; title?: string; message: string };
type warning = { notify: boolean; title?: string; message: string };

interface initialStateProps {
  success: success[];
  error: error[];
  warning: warning[];
};

// Initial STATE
const initialState: initialStateProps = {
  success: [{ notify: false, title: '', message: '' }],
  error: [{ notify: false, title: '', message: '' }],
  warning: [{notify: false, title: '', message: ''}],
};

const Notification = createSlice({
  name: "Notification",
  initialState,
  reducers: {
    // Set Progress
    setSuccess: (state, action: PayloadAction<success>) => {
      state.success = [...state.success, action.payload];

    },
    setError: (state, action: PayloadAction<error>) => {
      state.error = [...state.error, action.payload];

    }, 
    setWarning: (state, action: PayloadAction<warning>) => {
      state.warning = [...state.warning, action.payload];
    },
  },
});

export default Notification.reducer;
export const { setSuccess, setError, setWarning } = Notification.actions;
