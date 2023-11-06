import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Roles | Dashboard | AFA Notes",
  description: "Manage Account roles and permissions",
};

export default async function RootLayout({ children }: { children: React.ReactNode; }) {
  return (
    <>{children}</>
  )
}