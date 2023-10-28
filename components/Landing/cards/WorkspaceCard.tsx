import React from "react";
import { Avatar } from "@mantine/core";
import { IoIosArrowForward } from "react-icons/io";

const Workspace = () => {
  return (
    <div className="group cursor-pointer bg-[#EFEFEF] relative w-full h-[70px] rounded-md md:hover:bg-accent transition-all duration-[.2s] ease-in-out flex items-center px-2 gap-2 sm:w-full sm:gap-x-3 sm:px-4 sm:max-w-[648px] sm:h-[80px] md:h-[100px] active:scale-[0.98]">
      <Avatar
        size={"md"}
        style={{ backgroundColor: "transparent", border: "none" }}
        src="/images/landing/testimonials/Ellipse 2.png"
        className="md:w-[60px] md:h-[60px]"
      />
      <div className="flex flex-col justify-between gap-y-2">
        <p className="text-[11px] text-black font-[600] xs:text-[13px] sm:text-[15px] md:text-[20px] group-hover:text-light">
          AWS Machine Learning Community
        </p>
        <div className="flex items-center gap-x-2">
          <Avatar.Group spacing={"xs"} variant="transparent">
            <Avatar
              size={"sm"}
              style={{ backgroundColor: "transparent", border: "none" }}
              src="/images/landing/testimonials/Ellipse 1.png"
              className=""
            />
            <Avatar
              size={"sm"}
              style={{ backgroundColor: "transparent", border: "none" }}
              src="/images/landing/testimonials/Ellipse 2.png"
            />
            <Avatar
              size={"sm"}
              style={{ backgroundColor: "transparent", border: "none" }}
              src="/images/landing/testimonials/Ellipse 3.png"
            />
            <Avatar
              size={"sm"}
              style={{ backgroundColor: "transparent", border: "none" }}
              src="/images/landing/testimonials/Ellipse 1.png"
              className=""
            />
            <Avatar
              size={"sm"}
              style={{ backgroundColor: "transparent", border: "none" }}
              src="/images/landing/testimonials/Ellipse 2.png"
            />
          </Avatar.Group>
          <p className="text-textBody text-[10px] group-hover:text-light">
            23 members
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
