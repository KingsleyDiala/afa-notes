"use client";

import React from "react";
import Link from "next/link";

// Components
import { BasicButton } from "../ buttons";
import { Divider, Group } from "@mantine/core";

const Header = () => {
  return (
    <header className="w-full h-20 px-9 flex items-center justify-between">
      <div className="flex gap-10 items-center">
        <img className="w-[80px] h-[auto]" src="/images/Afanotes logo.png" alt="Logo" />
        <nav>
          <ul className="flex gap-5">
            <li className="hover:text-accent transition-all duration-100 ease-in">
              <Link href={"/"}> Home</Link>
            </li>
            <li className="hover:text-accent transition-all duration-100 ease-in">
              <Link href={"/benefits"}>Benefits</Link>
            </li>
            <li className="hover:text-accent transition-all duration-100 ease-in">
              <Link href={"/solutions"}>Solutions </Link>
            </li>
            <li className="hover:text-accent transition-all duration-100 ease-in">
              <Link href={"/downloads"}>Downloads </Link>
            </li>
            <li className="hover:text-accent transition-all duration-100 ease-in">
              <Link href={"/pricing"}>Pricing </Link>
            </li>
            <li className="hover:text-accent transition-all duration-100 ease-in">
              <Link href={"/testimonials"}>Testimonials </Link>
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
    </header>
  );
};

export default Header;
