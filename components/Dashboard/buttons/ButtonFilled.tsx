import React from "react";
import Link from "next/link";
import { BasicButtonProps } from "./types";

const BasicButton = ({ label, link, styles, outlined, onclick }: BasicButtonProps) => {
  return link ? (
    <Link href={link || "#"}>
      <button
        className={
          styles
            ? `border-[2px] border-solid border-accent text-md ${
                outlined ? "bg-opacity-0" : "bg-accent"
              } px-8 py-4 xs:px-6 xs:py-3 rounded-md ${
                outlined ? "text-accent" : "text-primary"
              } shadow-s  ${
                outlined ? "md:hover:bg-accent" : "md:hover:bg-opacity-0"
              }  ${
                outlined ? "md:hover:text-primary" : "md:hover:text-accent"
              }  transition-all duration-[.2s] ease-in active:transform active:scale-[.95] ${styles} lg:px-4 lg:py-2 sm:px-7 sm:py-3`
            : `border-[2px] border-solid border-accent text-md ${
                outlined ? "bg-opacity-0" : "bg-accent"
              } px-4 xs:px-6 py-2 xs:py-3 rounded-md ${
                outlined ? "text-accent" : "text-primary"
              } shadow-s  ${
                outlined ? "md:hover:bg-accent" : "md:hover:bg-opacity-0"
              }  ${
                outlined ? "md:hover:text-primary" : "md:hover:text-accent"
              }  transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:px-8 lg:py-4 sm:px-7 sm:py-3`
        }
      >
        {label}
      </button>
    </Link>
  ) : (
      <button
        onClick={onclick}
        className={
          styles
            ? `border-[2px] border-solid border-accent text-md ${
                outlined ? "bg-opacity-0" : "bg-accent"
              } px-8 py-4 xs:px-6 xs:py-3 rounded-md ${
                outlined ? "text-accent" : "text-primary"
              } shadow-s  ${
                outlined ? "md:hover:bg-accent" : "md:hover:bg-opacity-0"
              }  ${
                outlined ? "md:hover:text-primary" : "md:hover:text-accent"
              }  transition-all duration-[.2s] ease-in active:transform active:scale-[.95] ${styles} lg:px-4 lg:py-2 sm:px-7 sm:py-3`
            : `border-[2px] border-solid border-accent text-md ${
                outlined ? "bg-opacity-0" : "bg-accent"
              } px-4 xs:px-6 py-2 xs:py-3 rounded-md ${
                outlined ? "text-accent" : "text-primary"
              } shadow-s  ${
                outlined ? "md:hover:bg-accent" : "md:hover:bg-opacity-0"
              }  ${
                outlined ? "md:hover:text-primary" : "md:hover:text-accent"
              }  transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:px-8 lg:py-4 sm:px-7 sm:py-3`
        }
      >
        {label}
      </button>
  );
};

export default BasicButton;
