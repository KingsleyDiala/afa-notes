'use client'

import React from 'react';
import { signOut, } from 'next-auth/react';

// Hooks
import { usePathname } from 'next/navigation';

// Components
import Link from 'next/link';

// Icons
import { TfiReceipt } from 'react-icons/tfi';
import { BsPersonGear } from 'react-icons/bs';
import { VscUngroupByRefType } from 'react-icons/vsc';
import { AiOutlineUsergroupAdd, AiOutlineArrowRight } from "react-icons/ai";

const Sidebar = () => {
  const pathname = usePathname();

  const handleSignout = async () => {
    await signOut({ redirect: true });
  }
  
  return (
    <div className=" bg-primary h-full px-5 py-10">
      <div className="flex flex-col items-center justify-between h-[calc(100vh-170px)]">
        <div className="flex flex-col justify-center items-center gap-y-10 ">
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
              } font-[600]`}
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
              }`}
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
              }`}
            >
              <AiOutlineUsergroupAdd size={33} className="opacity-[0.8]" />
              <p className="text-[14px]">Invite Members</p>
            </div>
          </Link>
        </div>
        <div onClick={handleSignout} className="flex items-center gap-x-2 text-accent cursor-pointer font-[600]">
          <p>Sign Out</p>
          <AiOutlineArrowRight size={21} />
        </div>
      </div>
    </div>
  );
}

export default Sidebar;