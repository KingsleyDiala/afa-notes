'use client';
import React from "react";
import { useSession } from "next-auth/react";

// Components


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

  const name: string = session?.user?.name || "";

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
