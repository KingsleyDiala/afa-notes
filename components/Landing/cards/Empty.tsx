import React from "react";
// Icon
import { BsChatLeftText } from "react-icons/bs";

interface Props {
  icon: React.ReactNode;
  message: string;
}

const Empty: React.FC<Props> = ({icon, message}) => {
  return (
    <div
      className="-m-3 flex items-center flex-col gap-y-2 rounded-lg p-2 transition duration-150 ease-in-out  focus:outline-none focus-visible:ring focus-visible:ring-orange-500/50 h-[110px]"
    >
      <div className="w-[60px] h-[60px] rounded-full bg-accent-light flex items-center justify-center">
        {icon}
      </div>
      <p>{message}</p>
    </div>
  );
};

export default Empty;
