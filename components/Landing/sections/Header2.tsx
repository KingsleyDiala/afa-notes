"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

// Components
import MobileMenu2 from "../menu/MobileMenu2";
import HeaderRight from "../HeaderComponents/HeaderRight";

const Header2 = () => {
  return (
    <header className="items-center flex justify-center">
      <div className="w-[95%] max-w-[1840px] h-[100px] flex items-center justify-start lg:justify-between relative">
        <div className=" left-3 lg:hidden z-10">
          <MobileMenu2 />
        </div>
        <div className="flex items-center justify-center lg:gap-x-5 ">
          <Link href={"/"}>
            <Image
              width={60}
              height={60}
              className="w-[60px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 lg:relative lg:transform-none lg:left-0"
              src="/images/afa-note-logo.png"
              alt="AFAnotes logo"
              priority
            />
          </Link>

          <nav className="hidden lg:block">
            <ul className="flex gap-5">
              <Link href={"/"}>
                <li className="hover:text-accent transition-all duration-100 ease-in cursor-pointer">
                  Home
                </li>
              </Link>
              <Link href={"/#benefits"}>
                <li className="hover:text-accent transition-all duration-100 ease-in cursor-pointer">
                  Benefits
                </li>
              </Link>
              <Link href={"/#solutions"}>
                <li className="hover:text-accent transition-all duration-100 ease-in cursor-pointer">
                  Solutions
                </li>
              </Link>
              <Link href={"/#downloads"}>
                <li className="hover:text-accent transition-all duration-100 ease-in cursor-pointer">
                  Downloads
                </li>
              </Link>
              <Link href={"/#pricing"}>
                <li className="hover:text-accent transition-all duration-100 ease-in cursor-pointer">
                  Pricing
                </li>
              </Link>
              <Link href={"/#testimonials"}>
                <li className="hover:text-accent transition-all duration-100 ease-in cursor-pointer">
                  Testimonials
                </li>
              </Link>
            </ul>
          </nav>
        </div>
        <HeaderRight />
      </div>
    </header>
  );
};

export default Header2;
