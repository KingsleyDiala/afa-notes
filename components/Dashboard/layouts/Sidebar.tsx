'use client'

import React from 'react';
import SignOut from '@/auth/utils/SignOut';

// Hooks
import { usePathname } from 'next/navigation';

// Components
import Link from 'next/link';
import { ScrollArea } from '@mantine/core';

// Icons
import { TfiReceipt } from 'react-icons/tfi';
import { BsPersonGear } from 'react-icons/bs';
import { VscUngroupByRefType } from 'react-icons/vsc';
import { AiOutlineUsergroupAdd, AiOutlineArrowRight } from "react-icons/ai";

const Sidebar = () => {
  const pathname = usePathname();

  const handleSignOut = async () => {
    SignOut();
  }
  
  return (
    <div className=" bg-primary h-full px-5 py-10">
      <div className="flex flex-col items-center justify-between h-[calc(100vh-170px)]">
        <ScrollArea type="never" className="min-h-[100px] h-auto relative">
          <div className="flex flex-col justify-center items-center gap-y-10 h-[100%] px-2 ">
            <Link href={"/dashboard/billings"}>
              <div
                className={`flex flex-col justify-center items-center w-[140px] h-[110px] gap-y-3 hover:border-accent rounded-2xl hover:border-[2px] font-[600] transition-all duration-[.1] ease-in border-[2px] ${
                  pathname === "/dashboard/billings"
                    ? "text-accent border-accent shadow-xl"
                    : "border-primary"
                }`}
              >
                <TfiReceipt size={33} className="opacity-[0.8]" />
                <p className="text-[14px]">Plans & Billings</p>
              </div>
            </Link>

            <Link href={"/dashboard"}>
              <div
                className={`flex flex-col justify-center items-center w-[140px] h-[110px] gap-y-3 hover:border-accent rounded-2xl border-[2px] ${
                  pathname === "/dashboard"
                    ? "text-accent border-accent shadow-xl"
                    : "border-primary"
                } font-[600] transition-all duration-[.1] ease-in`}
              >
                <BsPersonGear size={33} className="opacity-[0.8]" />
                <p className="text-[14px]">Account & Profile</p>
              </div>
            </Link>

            <Link href={"/dashboard/roles"}>
              <div
                className={`flex flex-col justify-center items-center w-[140px] h-[110px] gap-y-3 hover:border-accent rounded-2xl hover:border-[2px] font-[600] border-[2px] ${
                  pathname === "/dashboard/roles"
                    ? "text-accent border-accent shadow-xl"
                    : "border-primary"
                } transition-all duration-[.1] ease-in`}
              >
                <VscUngroupByRefType size={33} className="opacity-[0.8]" />
                <p className="text-[14px]">Manage Roles</p>
              </div>
            </Link>

            <Link href={"/dashboard/invite-members"}>
              <div
                className={`flex flex-col justify-center items-center w-[140px] h-[110px] gap-y-3 hover:border-accent rounded-2xl hover:border-[2px] font-[600] border-[2px] ${
                  pathname === "/dashboard/invite-members"
                    ? "text-accent border-accent shadow-xl"
                    : "border-primary"
                } transition-all duration-[.1] ease-in`}
              >
                <AiOutlineUsergroupAdd size={33} className="opacity-[0.8]" />
                <p className="text-[14px]">Invite Members</p>
              </div>
            </Link>
          </div>
        </ScrollArea>
        <div
          onClick={handleSignOut}
          className="flex items-center gap-x-2 text-accent cursor-pointer font-[600] hover:bg-accent-light transition-all ease-in-out duration-200 bg-opacity-2 px-8 py-2 rounded-md"
        >
          <p>Sign Out</p>
          <AiOutlineArrowRight size={21} />
        </div>
      </div>
    </div>
  );
}

export default Sidebar;