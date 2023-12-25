'use client'
import React, {useState} from 'react';
import SignOut from '@/auth/utils/SignOut';

// Hooks
import {useClickOutside} from '@mantine/hooks';
import {usePathname} from 'next/navigation';

// Component
import Image from "next/image";
import Link from 'next/link';
import {Transition} from "@mantine/core";

// Assets
import logo from '../../../public/images/afa-note-logo.png';

// Icons
import {TfiReceipt} from 'react-icons/tfi';
import {BsPersonGear, BsPersonWorkspace} from 'react-icons/bs';
import {VscUngroupByRefType} from 'react-icons/vsc';
import {AiOutlineArrowRight, AiOutlineUsergroupAdd} from "react-icons/ai";
import {HiOutlineMenuAlt2} from "react-icons/hi";


const Menu = () => {
  const pathname = usePathname();

  const handleSignOut = async () => {
    SignOut();
  }


  return (
    <nav className="w-[260px] min-h-[500px] bg-primary drop-shadow-2xl flex flex-col px-[20px] py-[40px] items-start justify-center rounded-tr-2xl rounded-bl-2xl rounded-br-2xl z-[5] absolute sm:right-0">
      <div className="flex flex-col items-start justify-between h-full gap-y-20">
        <div className="flex flex-col justify-center items-center gap-y-14 ">
          <Link href={"/dashboard/billings"}>
            <div
              className={`flex justify-center items-center gap-x-5 rounded-2xl font-[600] transition-all duration-[.1] ease-in  ${
                pathname === "/dashboard/billings" ? "text-accent" : ""
              }`}
            >
              <TfiReceipt size={39} className="opacity-[0.8]" />
              <p className="md:text-[14px] opacity-80">Plans & Billings</p>
            </div>
          </Link>

          <Link href={"/dashboard"}>
            <div
              className={`flex  justify-center items-center gap-x-5  rounded-2xl  ${
                pathname === "/dashboard" ? "text-accent border-accent" : ""
              } font-[600]`}
            >
              <BsPersonGear size={39} className="opacity-[0.8]" />
              <p className="md:text-[14px] opacity-80">Account & Profile</p>
            </div>
          </Link>

          <Link href={"/dashboard/roles"}>
            <div
              className={`flex justify-center items-center gap-x-5 rounded-2xl font-[600]  ${
                pathname === "/dashboard/roles"
                  ? "text-accent border-accent"
                  : ""
              }`}
            >
              <VscUngroupByRefType size={39} className="opacity-[0.8]" />
              <p className="md:text-[14px] opacity-80">Manage Roles</p>
            </div>
          </Link>

          <Link href={"/dashboard/invite-members"}>
            <div
              className={`flex justify-center items-center gap-x-5 rounded-2xl font-[600]  ${
                pathname === "/dashboard/invite-members"
                  ? "text-accent border-accent"
                  : ""
              }`}
            >
              <AiOutlineUsergroupAdd size={39} className="opacity-[0.8]" />
              <p className="md:text-[14px] opacity-80">Invite Members</p>
            </div>
          </Link>

          <Link href={"/login/workspace"}>
            <div
              className={`flex justify-center items-center gap-x-5 rounded-2xl font-[600]  ${
                pathname === "/login/workspace"
                  ? "text-accent border-accent"
                  : ""
              }`}
            >
              <BsPersonWorkspace size={39} className="opacity-[0.8]" />
              <p className="md:text-[14px] opacity-80">Workspace</p>
            </div>
          </Link>
        </div>
        <div
          onClick={handleSignOut}
          className="flex items-center gap-x-2 ml-3 text-accent cursor-pointer font-[600]"
        >
          <p>Sign Out</p>
          <AiOutlineArrowRight size={21} />
        </div>
      </div>
    </nav>
  );
};

const MobileHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const ref = useClickOutside(() => setIsMenuOpen(false));

  const handleMenuClick = () => {
    setIsMenuOpen(prevState => !prevState);
  };

  return (
    <div className="md:hidden h-[90px] relative bg-primary flex items-center justify-start w-full md:justify-between flex-row px-4 sm:flex-row-reverse">
      <div
        ref={ref}
        onClick={handleMenuClick}
        className=" cursor-pointer sm:relative sm:left-0 z-20"
      >
        <HiOutlineMenuAlt2 size={24} />
        {
          <Transition
            mounted={isMenuOpen}
            transition="scale-y"
            duration={300}
            timingFunction="ease"
          >
            {(styles) => (
              <div
                className=" transition-all duration-[.1s] ease-in rounded-tr-2xl rounded-bl-2xl rounded-br-2xl drop-shadow-2xl"
                style={styles}
              >
                <Menu />
              </div>
            )}
          </Transition>
        }
      </div>
      <div className="w-[60px] h-[60px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <Link href={"/"}>
          <Image alt="AFAnotes logo" src={logo} width={69} height={69} priority />
        </Link>
      </div>
    </div>
  );
}

export default MobileHeader;