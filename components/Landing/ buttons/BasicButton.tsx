import React from 'react'
import Link from 'next/link';
import { BasicButtonProps } from './types';

const BasicButton = ({ label, link, styles, outlined }: BasicButtonProps) => {
  return (
    <Link href={link}>
      <button
        className={
          styles
            ? 
              `border-[2px] border-solid border-accent text-md ${
                outlined ? "bg-opacity-0" : "bg-accent"
              } px-8 py-4 xs:px-6 xs:py-3 rounded-md ${
                outlined ? "text-accent" : "text-primary"
              } shadow-s  ${
                outlined ? "hover:bg-accent" : "hover:bg-opacity-0"
              }  ${
                outlined ? "hover:text-primary" : "hover:text-accent"
              }  transition-all duration-[.2s] ease-in active:transform active:scale-[.95] ${styles} lg:px-4 lg:py-2`
            : `border-[2px] border-solid border-accent text-md ${
                outlined ? "bg-opacity-0" : "bg-accent"
              } px-4 xs:px-6 py-2 xs:py-3 sm:py-5 sm:px-10 rounded-md ${
                outlined ? "text-accent" : "text-primary"
              } shadow-s  ${
                outlined ? "hover:bg-accent" : "hover:bg-opacity-0"
              }  ${
                outlined ? "hover:text-primary" : "hover:text-accent"
              }  transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:px-8 lg:py-5`
        }
      >
        {label}
      </button>
    </Link>
  );
};

export default BasicButton;
