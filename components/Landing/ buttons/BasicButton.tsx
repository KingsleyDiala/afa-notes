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
              } px-8 py-4 rounded-md ${
                outlined ? "text-accent" : "text-primary"
              } shadow-s  ${
                outlined ? "hover:bg-accent" : "hover:bg-opacity-0"
              }  ${
                outlined ? "hover:text-primary" : "hover:text-accent"
              }  transition-all duration-[.2s] ease-in active:transform active:scale-[.95] ${styles}`
            : `border-[2px] border-solid border-accent text-md ${
                outlined ? "bg-opacity-0" : "bg-accent"
              } px-8 py-4 rounded-md ${
                outlined ? "text-accent" : "text-primary"
              } shadow-s  ${
                outlined ? "hover:bg-accent" : "hover:bg-opacity-0"
              }  ${
                outlined ? "hover:text-primary" : "hover:text-accent"
              }  transition-all duration-[.2s] ease-in active:transform active:scale-[.95]`
        }
      >
        {label}
      </button>
    </Link>
  );
};

export default BasicButton;
