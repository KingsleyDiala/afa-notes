import  store from "@/redux/store";
import { RootState, AppDispatch } from "@/redux/store";

type Selector<T> = (state: RootState) => T;

const useServerRedux = () => {
  const { dispatch } = store;

  const selector = <T>(selectFunction: Selector<T>): T => {
    const state = store.getState();
    return selectFunction(state);
  };

  return { dispatch, selector };
};

export default useServerRedux;
