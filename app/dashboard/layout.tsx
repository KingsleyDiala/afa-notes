import options from "../api/auth/[...nextauth]/options";
import type { Metadata } from "next";
import { setAuthorization } from "@/helpers/api/apiCore";

// Hooks
import { getServerSession } from "next-auth";

// Components;
import AppShell from "@/components/Dashboard/layouts/AppShell";
import { ComponentOverlay } from "@/components/Landing/overlays";
import FetchApi from "@/utils/FetchApi";


export const metadata: Metadata = {
  title: "Account & Profile | Dashboard | AFA Notes",
  description: "Manage Account and profile information.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
  }) {

  const session: any = await getServerSession(options);

  if (session) setAuthorization(session.user.refreshToken);

  return (
    <FetchApi>

        {session ? (
          <AppShell>
            {children}
          </AppShell>
        ) : (
          <div className="w-full h-[100vh] flex justify-center items-center">
            <ComponentOverlay visible={true} />
          </div>
        )}
    </FetchApi>
  );
};
