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
      <button className={`flex items-center justify-center px-[20px] py-[13px] bg-primary text-accent space-x-2 font-[550] rounded-md hover:transform hover:scale-[1.05] transition-all duration-[.2s] ease-in max-w-auto ${styles}`}>
        {icon}
        <p>{ label}</p>
      </button>
    </Link>
  )
}

export default ButtonWithIcon;
