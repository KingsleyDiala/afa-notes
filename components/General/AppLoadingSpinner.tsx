'use client'
import React, { useState, useEffect } from 'react';
import { ComponentOverlay } from '../Landing/overlays';
import Transition from "@/components/Dashboard/animations/Transition";
import { Toaster } from 'sonner';
import { AnimatePresence } from "framer-motion";
import { MantineProvider } from "@mantine/core";
import { Provider } from "react-redux";
import store from "@/redux/store";
import { SessionProvider } from "next-auth/react";

// Types
interface Props {
  children: React.ReactNode

}

const AppLoadingSpinner: React.FC<Props> = ({children}) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 100);
    // Clear timeout
    return () => clearTimeout(timeout);

  }, []);

  return (
    <SessionProvider>
      <Provider store={store}>
        <MantineProvider withGlobalStyles withNormalizeCSS>
          <AnimatePresence>
            {isLoading ? (
              <Transition
                className="w-[100vw] h-[100vh]"
                mounted={isLoading === true}
                entryTransition={"fade"}
                duration={100}
                exitDuration={100}
              >
                <ComponentOverlay visible={true} />
              </Transition>
            ) : (
              <Transition
                mounted={isLoading === false}
                entryTransition={"fade"}
                duration={500}
                exitDuration={300}
              >
                {children}
                <Toaster richColors />
              </Transition>
            )}
          </AnimatePresence>
        </MantineProvider>
      </Provider>
    </SessionProvider>
  );
}

export default AppLoadingSpinner;