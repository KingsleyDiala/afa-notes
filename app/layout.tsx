"use client"
import '../public/styles/globals.css'
import "../public/fonts/inter/inter.css";
import type { Metadata } from 'next';
import { MantineProvider } from '@mantine/core';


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
    <MantineProvider
        withGlobalStyles
        withNormalizeCSS
      >
        <html lang="en">
        <body>
          {children}
        </body>
      </html>
      </MantineProvider>
  );
};

