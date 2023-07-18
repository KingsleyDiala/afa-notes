"use client";

import React from "react";
import Link from "next/link";

// Components
import { BasicButton } from "../ buttons";
import { Divider, Group } from "@mantine/core";

// Anchors
interface HeaderProps {
  hero: any;
  benefits: any;
  solutions: any;
  downloads: any;
  pricing: any;
  testimonials: any;
}

const Header = ({ hero, benefits, solutions, downloads, pricing, testimonials }: HeaderProps) => {
  return (
    <header className="items-center flex justify-center">
      <div className="w-[95%] max-w-[1840px] h-20 flex items-center justify-between">
        <div className="flex gap-10 items-center">
          <img
            className="w-[80px] h-[auto]"
            src="/images/Afanotes logo.png"
            alt="Logo"
          />
          <nav>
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
        <div>
          <nav>
            <ul className="flex gap-6 items-center relative">
              <li>
                <Link
                  className="hover:text-accent transition-all duration-100 ease-in"
                  href={"/request"}
                >
                  {" "}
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
                link="/try"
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
