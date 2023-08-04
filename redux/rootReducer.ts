import { combineReducers } from "redux";

// Reducers
import loadingState from "./loading/LoadingReducer";

export const rootReducer = combineReducers({
  loadingState
});
