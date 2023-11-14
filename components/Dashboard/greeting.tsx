'use client';
import React from "react";
import { useSession } from "next-auth/react";
import { useRedux } from "@/helpers/hooks";

const Greeting: React.FC = () => {
  const currentHour: number = new Date().getHours();
  const { data: session } = useSession();

  let greeting: string;
  if (currentHour >= 5 && currentHour < 12) {
    greeting = "Good Morning";
  } else if (currentHour >= 12 && currentHour < 17) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  // initialize state management
  const { selector } = useRedux();

  // grab all the payment history
  const user: any = selector((state) => state.App.Auth.loggedInUser?.personalInfo);
  const name: string = user?.displayName || "";

  return (
    <div>
      {session?.user?.name !== 'undefined' ? (
        <p className="text-[24px] font-[500] capitalize">
          {greeting}, <strong>{name}</strong>
        </p>
      ) : (
        <p className="text-[24px] font-[500] capitalize">{greeting}</p>
      )}
    </div>
  );
};

export default Greeting;
