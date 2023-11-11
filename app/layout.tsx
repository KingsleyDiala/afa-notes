<<<<<<< HEAD
<<<<<<< HEAD
import "../public/styles/globals.css";
import "../public/fonts/inter/inter.css";
import type { Metadata } from 'next';
import { MantineProvider } from '@mantine/core';
import { Provider } from 'react-redux';
import store from '@/redux/store';
import { SessionProvider } from 'next-auth/react';
import { AnimatePresence } from 'framer-motion';
import { ComponentOverlay } from '@/components/Landing/overlays';
import { useEffect, useState } from 'react';
import Transition from '@/components/Dashboard/animations/Transition';
import { Toaster } from "sonner";

<<<<<<< HEAD
export const metadata: Metadata = {
  title: "AFA Notes",
  description: "Keep your organization in the loop.",
};
=======
"use client"
import '../public/styles/globals.css'
=======
import "../public/styles/globals.css";
>>>>>>> 6dadd56 (Styling: Add fixed Headers)
import "../public/fonts/inter/inter.css";
import type { Metadata } from "next";
import AppLoadingSpinner from "@/components/General/AppLoadingSpinner";

<<<<<<< HEAD
=======
>>>>>>> c92fd491290d5e3be6a80bc2d098829ae94fe645

const metadata: Metadata = {
  title: 'AFA Notes',
  description: 'Keep your organization in the loop.',
}
<<<<<<< HEAD
>>>>>>> 53cfcb3 (Refactored code for improved readability and)
=======
export const metadata: Metadata = {
  title: "AFA Notes",
  description: "Keep your organization in the loop.",
};
>>>>>>> 6dadd56 (Styling: Add fixed Headers)
=======
>>>>>>> c92fd491290d5e3be6a80bc2d098829ae94fe645

export default function RootLayout({
  children,
}: {
<<<<<<< HEAD
<<<<<<< HEAD
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <Provider store={store}>
        <AnimatePresence>
          <MantineProvider withGlobalStyles withNormalizeCSS>
            <html lang="en">
              <body className="relative">
                {isLoading ? (
                  <Transition
                    className='w-[100vw] h-[100vh]'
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
              </body>
            </html>
          </MantineProvider>
        </AnimatePresence>
      </Provider>
    </SessionProvider>
  );
}
=======
  children: React.ReactNode
  }) {
  
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 300)

    return () => clearTimeout(timeout);
  }, []);

=======
  children: React.ReactNode;
}) {
>>>>>>> 6dadd56 (Styling: Add fixed Headers)
  return (
      <html lang="en">
        <body className="relative">
          <AppLoadingSpinner>{children}</AppLoadingSpinner>
        </body>
      </html>
  );
<<<<<<< HEAD
};

>>>>>>> 53cfcb3 (Refactored code for improved readability and)
=======
}
>>>>>>> 6dadd56 (Styling: Add fixed Headers)
