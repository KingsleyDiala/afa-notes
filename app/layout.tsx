import "../public/styles/globals.css";
import "../public/fonts/inter/inter.css";
import type { Metadata } from "next";
import Providers from "./Providers"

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
      <body className="relative">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
