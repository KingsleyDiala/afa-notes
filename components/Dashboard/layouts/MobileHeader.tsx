import React from 'react';

// Component
import Image from "next/image";

// Assets
import logo from '../../../public/images/afa-note-logo.png';
import { HiOutlineMenuAlt2 } from 'react-icons/hi'

const MobileHeader = () => {
  return (
    <div className="md:hidden h-[90px] relative bg-primary flex items-center justify-center w-full sm:justify-between flex-row-reverse sm:px-7">
      <div className="absolute left-4 cursor-pointer sm:relative sm:left-0">
        <HiOutlineMenuAlt2 size={24} />
      </div>
      <div className="w-[60px] h-[60px]">
        <Image alt="Log" src={logo} width={100} height={100} />
      </div>
    </div>
  );
}

export default MobileHeader;