import React from 'react';
import { useSession } from 'next-auth/react';

// Component
import { Indicator, Skeleton } from '@mantine/core';
import Image from 'next/image';
import Greeting from '../greeting';

// Icons
import { BsChatLeftText, BsBell } from "react-icons/bs";

// Assets
import photo from '../../../public/images/dashboard/profile/placeholder.png';
import logo from '../../../public/images/afa-note-logo.png'

const Topbar = () => {
  const { data: session } = useSession();
  return (
    <div className="hidden md:flex h-[100px] items-center justify-end bg-primary w-full ">
      <div className="absolute left-10">
        <Image src={logo} alt="Logo" width={69} height={69} priority />
      </div>
      <div className="w-[calc(100vw-180px)] flex items-center justify-between px-7">
        <Greeting />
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

          <div className="relative w-[60px] h-[60px] cursor-pointer rounded-full flex justify-center items-center overflow-hidden">
            {session?.user ? (
              <Image
                src={session?.user?.image || photo}
                alt="Profile Picture"
                width={130}
                height={130}
              />
            ) : (
              <Skeleton circle mb="xl" className="w-full h-full" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Topbar;