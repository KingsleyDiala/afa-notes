// Types
import { RootState, AppDispatch } from "@/redux/store";
// Hooks
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";

const useRedux = () => {
  const dispatch = useDispatch<AppDispatch>();
  const selector: TypedUseSelectorHook<RootState> = useSelector;

  return { dispatch, selector };
};

export default useRedux;