import React from "react";
import Link from "next/link";

// Types
import { BasicButtonProps } from "./types";

interface ButtonWithIconProps extends BasicButtonProps {
  icon: any;
  disabled?: boolean;
}

const ButtonWithIcon = ({ link, styles, label, icon, disabled }: ButtonWithIconProps) => {
  return (
    <Link href={link}>
      <button
        disabled={disabled}
        className={`flex items-center justify-center px-[10px] xs:px-[25px] py-[10px] xs:py-[14px] sm:py-3 sm:px-7 lg:py-4 lg:px-10 bg-primary border-[1px] border-[rgba(0,0,0,.5)] text-center text-[10px] sm:text-[16px] gap-x-[5px] sm:gap-x-[10px] font-[550] rounded-md md:hover:transform xs:text-[14px] xs:w-fit transition-all duration-[.2s] ease-in min-w-[85px] ${styles}`}
      >
        {icon}
        <p>{label}</p>
      </button>
    </Link>
  );
};

export default ButtonWithIcon;
