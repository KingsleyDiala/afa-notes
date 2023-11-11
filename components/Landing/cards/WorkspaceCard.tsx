import React from "react";
import { Avatar } from "@mantine/core";
import { IoIosArrowForward } from "react-icons/io";
import { LoggedInUserType } from "@/types";
import Image from "next/image";

const Workspace = ({ workspace}: { workspace: LoggedInUserType}) => {
  return (
    <div className="group cursor-pointer bg-[#EFEFEF] relative w-full h-[70px] rounded-md md:hover:bg-accent transition-all duration-[.2s] ease-in-out flex items-center px-2 gap-2 sm:w-full sm:gap-x-3 sm:px-4 sm:max-w-[648px] sm:h-[80px] md:h-[100px] active:scale-[0.98]">
      <div className="relative w-[60px] h-[60px] cursor-pointer rounded-full flex justify-center items-center overflow-hidden bg-gray-light">
        <Image
          src={workspace.personalInfo?.image.imageURL as string}
          alt="Profile Picture"
          width={130}
          height={130}
          priority
        />
      </div>
      <div className="flex flex-col justify-between gap-y-2">
        <p className="text-[11px] text-black font-[600] xs:text-[13px] sm:text-[15px] md:text-[20px] group-hover:text-light">
          {workspace.businessInfo?.businessName.toUpperCase()}
        </p>
        <div className="flex items-center gap-x-2">
          <Avatar.Group spacing={"xs"} variant="transparent">
            {workspace.users?.slice(0, 5).map((user, index) => (
              <Avatar
                key={index}
                size={"sm"}
                radius="xl" // This will make it round
                style={{ backgroundColor: "transparent", border: "none" }}
                src={user.image.imageURL}
                alt={user.image.filename || "Profile photo"}
              />
            ))}
          </Avatar.Group>
          <p className="text-textBody text-[10px] group-hover:text-light">
            {workspace.users?.length} members
          </p>
        </div>
      </div>
      <div className="absolute right-3">
        <IoIosArrowForward
          size={18}
          className="text-accent group-hover:text-light"
        />
      </div>
    </div>
  );
};

export default Workspace;
