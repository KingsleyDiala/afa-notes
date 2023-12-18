import "../public/styles/globals.css";
import "../public/fonts/inter/inter.css";
import type { Metadata } from "next";
import Providers from "./Providers"
import Head from "next/head";

export const metadata: Metadata = {
  title: "AFA Notes",
  description: "Keep your organization in the loop.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
  }) {
  return (
    <html lang="en">
      <Head>
        {/* Google Tag Manager script */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-P2GB6H6VZP"
        ></script>
        <script>
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-P2GB6H6VZP');
        `}
        </script>
      </Head>
      <body className="relative">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
