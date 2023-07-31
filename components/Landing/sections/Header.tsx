"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

// Components
import { BasicButton } from "../ buttons";
import { Divider, Group } from "@mantine/core";
import MobileMenu from "../menu/MobileMenu";

// Anchors
interface HeaderProps {
  hero: any;
  benefits: any;
  solutions: any;
  downloads: any;
  pricing: any;
  testimonials: any;
}

const Header = ({
  hero,
  benefits,
  solutions, 
  downloads,
  pricing,
  testimonials,
}: HeaderProps) => {
  return (
    <header className="items-center flex justify-center">
      <div className="w-[95%] max-w-[1840px] h-[100px] flex items-center justify-start lg:justify-between relative">
        <div className=" left-3 lg:hidden z-10">
          <MobileMenu
            hero={hero}
            benefits={benefits}
            solutions={solutions}
            downloads={downloads}
            pricing={pricing}
            testimonials={testimonials}
          />
        </div>
        <div className="flex items-center justify-center lg:gap-x-5 ">
          <Image
            width={60}
            height={60}
            className="w-[60px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 lg:relative lg:transform-none lg:left-0"
            src="/images/afa-note-logo.png"
            alt="Logo"
          />

          <nav className="hidden lg:block">
            <ul className="flex gap-5">
              <li
                onClick={() =>
                  hero.scrollIntoView({
                    alignment: "start",
                  })
                }
                className="hover:text-accent transition-all duration-100 ease-in cursor-pointer"
              >
                Home
              </li>
              <li
                onClick={() => benefits.scrollIntoView({ alignment: "start" })}
                className="hover:text-accent transition-all duration-100 ease-in cursor-pointer"
              >
                Benefits
              </li>
              <li
                onClick={() => solutions.scrollIntoView({ alignment: "start" })}
                className="hover:text-accent transition-all duration-100 ease-in cursor-pointer"
              >
                Solutions
              </li>
              <li
                onClick={() => downloads.scrollIntoView({ alignment: "start" })}
                className="hover:text-accent transition-all duration-100 ease-in cursor-pointer"
              >
                Downloads
              </li>
              <li
                onClick={() => pricing.scrollIntoView({ alignment: "start" })}
                className="hover:text-accent transition-all duration-100 ease-in cursor-pointer"
              >
                Pricing
              </li>
              <li
                onClick={() =>
                  testimonials.scrollIntoView({ alignment: "start" })
                }
                className="hover:text-accent transition-all duration-100 ease-in cursor-pointer"
              >
                Testimonials
              </li>
            </ul>
          </nav>
        </div>
        <div className="hidden lg:block">
          <nav>
            <ul className="flex gap-6 items-center relative">
              <li>
                <Link
                  className="hover:text-accent transition-all duration-100 ease-in"
                  href={"/contact"}
                >
                  Request for Demo
                </Link>
              </li>
              <Group>
                <Divider
                  color="rgba(0, 0, 0, .2)"
                  size={"sm"}
                  h={"25px"}
                  orientation="vertical"
                />
              </Group>
              <li className="hover:text-accent transition-all duration-100 ease-in">
                <Link href={"/login"}>Login </Link>
              </li>
              <BasicButton
                label="Try AFA Risk-Free"
                link="/signup"
                styles={`px-8 py-3 bg-accent rounded-md text-primary shadow-sm`}
              />
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
