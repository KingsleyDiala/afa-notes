
import { useSession } from 'next-auth/react';
import {useHover} from '@/helpers/hooks';

// Component
import { Indicator, Skeleton } from '@mantine/core';
import Image from 'next/image';
import Greeting from '../greeting';
import Transition from '../animations/Transition';
import SignOut from '@/auth/utils/SignOut';
import Link from 'next/link';

// Icons
import { BsChatLeftText, BsBell } from "react-icons/bs";
import { GoSignOut } from 'react-icons/go';
import { BiSolidUser } from 'react-icons/bi';

// Assets
import photo from '../../../public/images/dashboard/profile/placeholder.png';
import logo from '../../../public/images/afa-note-logo.png'

const Topbar = () => {
  const { data: session } = useSession();
  const { hovered, ref } = useHover();

  return (
    <div className="hidden md:flex h-[100px] items-center justify-end bg-primary w-full ">
      <div className="absolute left-10">
        <Link href={"/"}>
          <Image src={logo} alt="Logo" width={69} height={69} priority />
        </Link>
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

          <div ref={ref} className="relative">
            <div className="relative w-[60px] h-[60px] cursor-pointer rounded-full flex justify-center items-center overflow-hidden bg-gray-light">
              {session?.user?.image ? (
                <Image
                  src={session?.user?.image || photo}
                  alt="Profile Picture"
                  width={130}
                  height={130}
                />
              ) : (
                <BiSolidUser size={30} className="opacity-[0.8]" />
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
      </div>
    </div>
  );
}

export default Topbar;