// Types
import {AppDispatch, RootState} from "@/redux/store";
// Hooks
import {TypedUseSelectorHook, useDispatch, useSelector} from "react-redux";

const useRedux = () => {
  const dispatch = useDispatch<AppDispatch>();
  const selector: TypedUseSelectorHook<RootState> = useSelector;

  return { dispatch, selector };
};

export default useRedux;