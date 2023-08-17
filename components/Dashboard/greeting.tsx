'use client';
import React from "react";
import { useSession } from "next-auth/react";

// Components
import { Skeleton } from "@mantine/core";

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

  const name: string = session?.user?.name || "David Praise";

  return (
    <div>
      {session?.user ?
        (
          <p className="text-[24px] font-[500] capitalize">
            {greeting}, <strong>{name}</strong>
          </p>
        )
        :(
          <Skeleton height={15} radius="xl" />
        )}
    </div>
  );
};

export default Greeting;
