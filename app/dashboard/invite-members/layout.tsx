import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Invite Members | Dashboard | AFA Notes",
  description: "Invite new members to team.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>{children}</>
  )
};