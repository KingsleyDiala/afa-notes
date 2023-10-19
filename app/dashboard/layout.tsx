import options from "../api/auth/[...nextauth]/options";
import type { Metadata } from "next";
import SignOut from "@/auth/utils/SignOut";
import { setAuthorization } from "@/helpers/api/apiCore";

// Hooks
import { getServerSession } from "next-auth";
import { useServerRedux } from "@/helpers/hooks/";

// Components;
import AppShell from "@/components/Dashboard/layouts/AppShell";
import Notification from "@/components/Dashboard/notifications/Notification";
import Transition from "@/components/Dashboard/animations/Transition";
import { ComponentOverlay } from "@/components/Landing/overlays";
import FetchApi from "@/utils/FetchApi";
import { NotificationLayout } from "@/components/Dashboard/utils";
import { signOut } from "next-auth/react";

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

  const { success, warning, error } = AlertState();

  return (
    <FetchApi>
      <NotificationLayout>
        {session ? (
          <AppShell>
            <div className="w-fit h-fit flex flex-col justify-end space-y-4 absolute bottom-6 right-3 z-50">
              {/* RENDER SUCCESS NOTIFICATION */}
              {success.map((item, index) => (
                <Transition
                  mounted={item?.notify || false}
                  entryTransition={"slide-right"}
                  duration={500}
                  exitDuration={300}
                  key={index}
                >
                  <Notification variant="success" message={item?.message} />
                </Transition>
              ))}

              {/* RENDER ERROR NOTIFICATION */}
              {error.map((item, index) => (
                <Transition
                  mounted={item?.notify || false}
                  entryTransition={"slide-right"}
                  duration={500}
                  exitDuration={300}
                  key={index}
                >
                  <Notification variant="error" message={item?.message} />
                </Transition>
              ))}

              {/* RENDER WARNING NOTIFICATION */}
              {warning.map((item, index) => (
                <Transition
                  key={index}
                  mounted={item?.notify || false}
                  entryTransition={"slide-right"}
                  duration={100}
                  exitDuration={300}
                >
                  <Notification
                    key={index}
                    variant="warning"
                    message={item?.message}
                  />
                </Transition>
              ))}
            </div>
            {children}
          </AppShell>
        ) : (
          <div className="w-full h-[100vh] flex justify-center items-center">
            <ComponentOverlay visible={true} />
          </div>
        )}
      </NotificationLayout>
    </FetchApi>
  );
};


function AlertState() {
  const { selector } = useServerRedux();
  const success = selector((state) => state.App.Notification.success);
  const warning = selector((state) => state.App.Notification.warning);
  const error = selector((state) => state.App.Notification.error);

  return {success, warning, error}
};