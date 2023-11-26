import React from "react";
// Icon
import { BiSolidUser } from "react-icons/bi";

// Types
interface Props {
  item: {
    name: string;
    description: string;
  };
}

const MessageCard: React.FC<Props> = ({ item }) => {
  return (
    <div
      key={item.name}
      className="-m-3 flex items-center rounded-lg p-2 transition duration-150 ease-in-out hover:bg-accent-light focus:outline-none cursor-pointer focus-visible:ring focus-visible:ring-orange-500/50"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center text-white sm:h-12 sm:w-12 rounded-full bg-accent-light overflow-hidden">
        <BiSolidUser className="text-accent" size={37} />
      </div>
      <div className="ml-4">
        <p className="text-sm font-medium text-gray-900">{item.name}</p>
        <p className="text-sm text-gray-500">{item.description}</p>
      </div>
    </div>
  );
};

export default MessageCard;
