import React from 'react'
import Link from 'next/link';
import { BasicButtonProps } from './types';

const BasicButton = ({ label, link, styles }: BasicButtonProps) => {
  return (
    <Link href={link}>
      <button
        className={
          styles
            ? styles +
              "rounded-md text-primary shadow-s  hover:bg-opacity-0  hover:text-accent  transition-all duration-100 ease-in border-[2px] border-solid border-accent active:transform active:scale-[.95]"
            : "border-[2px] border-solid border-accent text-md bg-accent px-8 py-4 rounded-md text-primary shadow-s  hover:bg-opacity-0  hover:text-accent  transition-all duration-100 ease-in active:transform active:scale-[.95]"
        }
      >
        {label}
      </button>
    </Link>
  );
};

export default BasicButton;
