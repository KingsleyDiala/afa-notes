import React from 'react'
import Link from 'next/link';


// Types
import { BasicButtonProps } from './types';

interface ButtonWithIconProps extends BasicButtonProps {
  icon: any;
}

const ButtonWithIcon = ({ link, styles, label, icon}: ButtonWithIconProps) => {
  return (
    <Link href={link} >
      <button className={`flex items-center justify-center px-[10px] xs:px-full py-[10px] xs:py-[14px] sm:py-[20px] sm:px-[35px] lg:py-5px] bg-primary text-accent text-center text-[10px] sm:text-[16px] space-x-[5px] sm:space-x-[10px] font-[550] rounded-md md:hover:transform xs:text-[14px] md:hover:scale-[1.05] xs:w-fit transition-all duration-[.2s] ease-in ${styles}`}>
        {icon}
        <p>{ label}</p>
      </button>
    </Link>
  )
}

export default ButtonWithIcon;
