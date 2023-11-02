import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plans & Billings | Dashboard | AFA Notes",
  description: "Manage your plans and monthly billings.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>{children}</>
  )
};