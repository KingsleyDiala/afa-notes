// Desc: Header component for landing page
// Path: components/Landing/sections/Header.tsx

import React from "react";
import Link from "next/link";
import Image from "next/image";

// Components
import { BasicButton } from "../ buttons";
import { Divider, Group } from "@mantine/core";
import MobileMenu from "../menu/MobileMenu";
<<<<<<< HEAD
<<<<<<< HEAD
import { useSession } from "next-auth/react";
import Transition from "@/components/Dashboard/animations/Transition";
import { Indicator, Skeleton } from "@mantine/core";

// Hooks
import { useHover } from "@/helpers/hooks";

// Icons
import { BsChatLeftText, BsBell } from "react-icons/bs";
import { GoSignOut } from 'react-icons/go';
import { RxDashboard } from 'react-icons/rx';
import { BiSolidUser } from "react-icons/bi";

// Assets
import photo from "../../../public/images/dashboard/profile/placeholder.png";

// Helper
import SignOut from "@/auth/utils/SignOut";
=======
import { HeaderRight } from "../HeaderComponents.tsx";
>>>>>>> 6dadd56 (Styling: Add fixed Headers)
=======
import { HeaderRight } from "../HeaderComponents.tsx";
>>>>>>> c92fd491290d5e3be6a80bc2d098829ae94fe645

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
  const { data: session } = useSession();
  const { hovered, ref } = useHover();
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
<<<<<<< HEAD
<<<<<<< HEAD
        <div className="hidden lg:block">
          {session ? (
            <div className="flex items-center justify-center gap-x-10">
              <Indicator
                className="cursor-pointer"
                color="red"
                inline
                processing
                size={12}
              >
                <BsChatLeftText size={28} />
              </Indicator>

              <Indicator
                className="cursor-pointer"
                color="red"
                inline
                processing
                size={12}
              >
                <BsBell size={28} />
              </Indicator>

              <div ref={ref} className="relative">
                <div className="relative w-[60px] h-[60px] cursor-pointer rounded-full flex justify-center items-center overflow-hidden bg-gray-light">
                  {session?.user?.image === "undefined" ||
                  session?.user?.image === null ? (
                    <BiSolidUser size={40} className="opacity-[0.8]" />
                  ) : (
                    <Image
                      src={session?.user?.image || photo}
                      alt="Profile Picture"
                      width={130}
                      height={130}
                    />
                  )}
                </div>
                <Transition
                  className="mt-2"
                  duration={200}
                  entryTransition="scale-y"
                  mounted={hovered}
                  exitDuration={200}
                >
                  <div className="flex flex-col gap-y-2 items-center justify-center px-3 py-2 rounded-lg bg-primary right-0 z-[10] absolute shadow-[0px_2px_5px_1px_rgba(0,0,0,0.1)]">
                    <Link
                      href={"/dashboard"}
                      className="flex items-center justify-between gap-x-2 text-textBody cursor-pointer font-[600] w-[200px] hover:bg-accent-light transition-all ease-in-out duration-200 bg-opacity-2 px-5 py-2 rounded-md"
                    >
                      <p>Dashboard </p>
                      <RxDashboard size={21} />
                    </Link>

                    <div
                      onClick={() => SignOut()}
                      className="flex items-center justify-between gap-x-2 text-accent cursor-pointer font-[600] w-[200px] hover:bg-accent-light transition-all ease-in-out duration-200 bg-opacity-2 px-5 py-2 rounded-md"
                    >
                      <p>Sign Out </p>
                      <GoSignOut size={21} />
                    </div>
                  </div>
                </Transition>
              </div>
            </div>
          ) : (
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
          )}
        </div>
=======
        <HeaderRight />
>>>>>>> 6dadd56 (Styling: Add fixed Headers)
=======
        <HeaderRight />
>>>>>>> c92fd491290d5e3be6a80bc2d098829ae94fe645
      </div>
    </header>
  );
};

export default Header;
