"use client";
import type { Metadata } from "next";

// Authentication
import { AuthProvider } from "@/auth/AuthContext";
import PrivateRoutes from "@/auth/PrivateRoutes";

// Components
import AppShell from "@/components/Dashboard/layouts/AppShell";

const metadata: Metadata = {
  title: "AFA Notes",
  description: "Keep your organization in the loop.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PrivateRoutes>
      <html lang="en">
        <body>
          <AppShell>{children}</AppShell>
        </body>
      </html>
    </PrivateRoutes>
  );
}
