"use client";
import type { Metadata } from "next";

// Hooks
import { useRedux } from "@/helpers/hooks";

// Components
import Notification from "@/components/Dashboard/notifications/Notification";
import Transition from "@/components/Dashboard/animations/Transition";

const metadata: Metadata = {
  title: "AFA Notes",
  description: "Keep your organization in the loop.",
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
  }) {
      const { selector } = useRedux();
      const success = selector((state) => state.App.Notification.success);
      const warning = selector((state) => state.App.Notification.warning);
      const error = selector((state) => state.App.Notification.error);
  return (
    <div className="relative">
      <div
        key={"key"}
        className="w-fit h-fit flex flex-col justify-end space-y-4 absolute bottom-6 right-3 z-50"
      >
        {/* RENDER SUCCESS NOTIFICATION */}
        {success.map((item, index) => (
          <Transition
            mounted={item?.notify || false}
            entryTransition={"slide-right"}
            duration={200}
            exitDuration={1000}
            key={index}
            forNotification={true}
          >
            <Notification
              variant="success"
              message={item?.message}
              title={item?.title}
            />
          </Transition>
        ))}

        {/* RENDER ERROR NOTIFICATION */}
        {error.map((item, index) => (
          <Transition
            mounted={item?.notify || false}
            entryTransition={"slide-right"}
            duration={200}
            exitDuration={1000}
            key={index}
            forNotification={true}
          >
            <Notification
              variant="error"
              message={item?.message}
              title={item?.title}
            />
          </Transition>
        ))}

        {/* RENDER WARNING NOTIFICATION */}
        {warning.map((item, index) => (
          <Transition
            mounted={item?.notify || false}
            entryTransition={"slide-right"}
            duration={200}
            exitDuration={1000}
            key={index}
            forNotification={true}
          >
            <Notification
              variant="warning"
              message={item?.message}
              title={item?.title}
            />
          </Transition>
        ))}
      </div>
      {children}
    </div>
  );
}
