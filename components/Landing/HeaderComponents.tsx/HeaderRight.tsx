'use client'
import React from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { BasicButton } from "@/components/Landing/buttons";
import { Divider, Group } from "@mantine/core";
import { Message, Notification } from "@/components/Dashboard/notifications";
import { Profile } from "@/components/Dashboard/menus";

const HeaderRight: React.FC =  () => {
  const {data: session} = useSession();

  return (
    <div className="hidden lg:block">
      {session?.user ? (
        <div className="flex items-center justify-center gap-x-10">
          <Message />
          <Notification />
          <Profile />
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
  );
};

export default HeaderRight;
