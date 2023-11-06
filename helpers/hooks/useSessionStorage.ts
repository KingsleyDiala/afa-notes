import { useState, useEffect } from "react";


  // Set set Session Storage Function
  const setSessionStorage = (key: string, session: string) => {
    useEffect(() => {
      sessionStorage.setItem(key, session);
    }, []);
  };

  // Get storage session function
const getSessionStorage = (key: string) => {
    // Store storage item
    const [value, setValue] = useState<any | null>(null);
    // Get value from storage (Avoiding SSR errors)
    useEffect(() => {
      setValue(sessionStorage.getItem(key));
    },[]);
    return value;
};

  // Remove Item from storage
  const removeItem = (key:string) => {
    useEffect(() => {
      sessionStorage.removeItem(key);
    }, []);
  }


export { removeItem, getSessionStorage, setSessionStorage  };