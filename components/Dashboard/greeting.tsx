import React from "react";

const Greeting: React.FC = () => {
  const currentHour: number = new Date().getHours();

  let greeting: string;
  if (currentHour >= 5 && currentHour < 12) {
    greeting = "Good Morning";
  } else if (currentHour >= 12 && currentHour < 17) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  const name: string = "David Praise";

  return (
    <div>
      <p className="text-[24px] font-[500]">
        {greeting},{" "}<strong>{name}</strong>
      </p>
    </div>
  );
};

export default Greeting;
