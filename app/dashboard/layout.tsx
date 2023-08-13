"use client";
import type { Metadata } from "next";

// Authentication
import { AuthProvider } from "@/auth/AuthContext";
import PrivateRoutes from "@/auth/PrivateRoutes";

// Hooks
import { useRedux } from "@/helpers/hooks";

// Components
import AppShell from "@/components/Dashboard/layouts/AppShell";
import Notification from "@/components/Dashboard/notifications/Notification";
import Transition from "@/components/Dashboard/animations/Transition";

const metadata: Metadata = {
  title: "AFA Notes",
  description: "Keep your organization in the loop.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
  }) {

  const { selector } = useRedux();
  const success = selector((state) => state.App.Notification.success);
  const warning = selector((state) => state.App.Notification.warning);
  const error = selector((state) => state.App.Notification.error);

  return (
    <>
      <AppShell>
        <div className="w-fit h-full flex flex-col space-y-4 absolute bottom-6 right-3 z-50">
          {/* RENDER SUCCESS NOTIFICATION */}
          {success.map((item, index) => (
            <Transition
              mounted={item.notify}
              entryTransition={"slide-right"}
              duration={500}
              exitDuration={300}
              key={index}
            >
              <Notification
                variant="success"
                message={item.message}
              />
            </Transition>
          ))}

          {/* RENDER ERROR NOTIFICATION */}
          {error.map((item, index) => (
            <Transition
              mounted={item.notify}
              entryTransition={"slide-right"}
              duration={500}
              exitDuration={300}
              key={index}
            >
              <Notification
                variant="error"
                message={item.message}
              />
            </Transition>
          ))}

          {/* RENDER WARNING NOTIFICATION */}
          {warning.map((item, index) => (
            <Transition
              key={index}
              mounted={item.notify}
              entryTransition={"slide-right"}
              duration={100}
              exitDuration={300}
            >
              <Notification
                key={index}
                variant="warning"
                message={item.message}
              />
            </Transition>
          ))}
        </div>
        {children}
      </AppShell>
    </>
  );
};
