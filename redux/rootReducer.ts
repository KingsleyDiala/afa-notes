import { combineReducers } from "redux";

// Reducers
import LoadingState from "./loading/LoadingReducer";
import SignUpProgress from "./progress/progressReducer";
import Notification from "./Notification/NotificationReducer";
import Auth from "./Auth/AuthReducer";

export const rootReducer = combineReducers({
  Auth,
  LoadingState,
  SignUpProgress,
  Notification,
});
