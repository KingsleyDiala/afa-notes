"use client"
import '../public/styles/globals.css'
import "../public/fonts/inter/inter.css";
import type { Metadata } from 'next';
import { MantineProvider } from '@mantine/core';
import { Provider } from 'react-redux';
import store from '@/redux/store';
import { SessionProvider } from 'next-auth/react';
import { AnimatePresence } from 'framer-motion';


const metadata: Metadata = {
  title: 'AFA Notes',
  description: 'Keep your organization in the loop.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
  }) {
  return (
    <SessionProvider>
      <Provider store={store}>
        <AnimatePresence>
          <MantineProvider withGlobalStyles withNormalizeCSS>
            <html lang="en">
              <body className="relative">{children}</body>
            </html>
          </MantineProvider>
        </AnimatePresence>
      </Provider>
    </SessionProvider>
  );
};

