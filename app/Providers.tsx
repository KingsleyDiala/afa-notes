"use client";

import { NextUIProvider } from "@nextui-org/react";
import { Toaster } from "sonner";
import "../public/styles/globals.css";
import "../public/fonts/inter/inter.css";
import { MantineProvider } from "@mantine/core";
import { Provider } from "react-redux";
import store from "@/redux/store";
import { SessionProvider } from "next-auth/react";
import { AnimatePresence } from "framer-motion";
import { ComponentOverlay } from "@/components/Landing/overlays";
import { useEffect, useState } from "react";
import Transition from "@/components/Dashboard/animations/Transition";


const Providers = ({ children }: { children: React.ReactNode }) => {

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <SessionProvider>
      <Provider store={store}>
        <AnimatePresence>
          <NextUIProvider>
            <MantineProvider withGlobalStyles withNormalizeCSS>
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
            </MantineProvider>
          </NextUIProvider>
        </AnimatePresence>
      </Provider>
    </SessionProvider>
  );
}

export default Providers;
