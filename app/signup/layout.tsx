import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up || AFA Notes",
  description: "Sign up for AFA Notes",
};

export default async function SignupLayout({
  children,
}: {
  children: React.ReactNode;
  }) {
  return (
    <div className="relative">
      {children}
    </div>
  );
}
