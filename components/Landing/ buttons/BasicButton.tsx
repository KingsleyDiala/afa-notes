import React from 'react'
import Link from 'next/link';
import { BasicButtonProps } from './types';

const BasicButton = ({ label, link, styles }: BasicButtonProps) => {
  return (
    <button
      className={
        styles ? styles : "text-md px-8 py-5 bg-accent rounded-md text-primary shadow-s"
      }
    >
      <Link href={link}> {label} </Link>
    </button>
  );
};

export default BasicButton;
