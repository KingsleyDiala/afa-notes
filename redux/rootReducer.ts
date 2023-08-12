import { combineReducers } from "redux";

// Reducers
import loadingState from "./loading/LoadingReducer";
import SignUpProgress from "./progress/progressReducer";
import Notification from "./Notification/NotificationReducer";

export const rootReducer = combineReducers({
  loadingState,
  SignUpProgress,
  Notification,
});
