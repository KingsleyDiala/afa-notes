import { configureStore } from "@reduxjs/toolkit";
import {rootReducer as App} from "./rootReducer";

const store = configureStore({
  reducer: {
    App
  }
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;