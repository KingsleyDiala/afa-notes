"use client";
import React, {useState, useEffect} from "react";
import { Popover, Transition } from "@headlessui/react";
import { Fragment } from "react";
import Image from "next/image";
import SignOut from "@/auth/utils/SignOut";
import { GoSignOut } from "react-icons/go";
import Link from "next/link";
import { RxDashboard } from "react-icons/rx";
import { useRedux } from "@/helpers/hooks";
import { BsPersonWorkspace } from "react-icons/bs";
import { Divider } from "@mantine/core";
import { MdContactSupport } from "react-icons/md";
import { VscFeedback } from "react-icons/vsc";

// Icons
import { BiSolidUser } from "react-icons/bi";

const Notification: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const { selector } = useRedux();
  const user = selector((state) => state.App.Auth.loggedInUser);
  const [key, setKey] = useState<number>(0);

  useEffect(() => {
    setKey(Date.now());
    setImage(user?.personalInfo?.image.imageURL + `?${key}`);
  },[user]);

  return (
    <div className="h-fit max-w-300px relative">
      <Popover className="relative">
        {({ open }) => (
          <>
            <Popover.Button className={"focus:outline-none"}>
              <div className="relative w-[60px] h-[60px] cursor-pointer rounded-full flex justify-center items-center overflow-hidden bg-gray-light">
                {image !== "undefined?0" &&
                image !== null &&
                image !== undefined ? (
                  <Image
                    key={key}
                    src={image}
                    alt="Profile Picture"
                    width={130}
                    height={130}
                    priority
                  />
                ) : (
                  <BiSolidUser size={30} className="opacity-[0.8]" />
                )}
              </div>
            </Popover.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 translate-y-1"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-1"
            >
              <Popover.Panel className="absolute -right-0 z-10 mt-3 w-screen max-w-sm transform px-4 sm:px-0 lg:max-w-[400px] h-fit bg-primary">
                <div className="flex flex-col gap-y-2 items-center justify-center px-3 py-2 rounded-lg bg-primary right-0 z-[10] absolute shadow-[0px_2px_5px_1px_rgba(0,0,0,0.1)]">
                  <div className="flex flex-col items-start justify-center gap-y-2 w-[250px] py-2 px-2 select-none">
                    <p className="font-[800] text-[13px] opacity-70">ACCOUNT</p>
                    <div className="flex items-center gap-x-3">
                      {image !== "undefined?0" &&
                      image !== null &&
                      image !== undefined ? (
                        <Image
                          key={key}
                          src={image}
                          alt="Profile Picture"
                          width={30}
                          height={30}
                          priority
                          className="rounded-full"
                        />
                      ) : (
                        <BiSolidUser size={30} className="opacity-[0.8]" />
                      )}
                      <div>
                        <p className="font-[600] text-textBody">
                          {user?.personalInfo?.fullname &&
                          user?.personalInfo?.fullname?.length > 27
                            ? user?.personalInfo?.fullname
                                ?.slice(0, 27)
                                .concat("...")
                            : user?.personalInfo?.fullname}
                        </p>
                        <p className="font-[400] text-[12px] text-textBody opacity-70">
                          {user?.personalInfo?.email &&
                          user?.personalInfo?.email?.length > 27
                            ? user?.personalInfo?.email
                                ?.slice(0, 27)
                                .concat("...")
                            : user?.personalInfo?.email}
                        </p>
                      </div>
                    </div>
                    <p className="font-[700] text-[15px] opacity-70 text-black-light">
                      {user?.businessInfo?.businessName &&
                      user?.businessInfo?.businessName?.length > 27
                        ? user?.businessInfo?.businessName
                            ?.slice(0, 27)
                            .concat("...")
                        : user?.businessInfo?.businessName}
                    </p>
                  </div>
                  <Divider size={"xs"} className="w-full my-2" />
                  <Link
                    href={"/dashboard"}
                    className="flex items-center justify-between gap-x-2 text-textBody cursor-pointer font-[600] w-[250px] hover:bg-accent-light transition-all ease-in-out duration-200 bg-opacity-2 px-5 py-2 rounded-md"
                  >
                    <p>Dashboard </p>
                    <RxDashboard size={21} />
                  </Link>

                  <Link
                    href={"/login/workspace"}
                    className="flex items-center justify-between gap-x-2 text-textBody cursor-pointer font-[600] w-[250px] hover:bg-accent-light transition-all ease-in-out duration-200 bg-opacity-2 px-5 py-2 rounded-md"
                  >
                    <p>Workspace </p>
                    <BsPersonWorkspace size={21} />
                  </Link>

                  {/* <Link
                    href={"/contact"}
                    className="flex items-center justify-between gap-x-2 text-textBody cursor-pointer font-[600] w-[250px] hover:bg-accent-light transition-all ease-in-out duration-200 bg-opacity-2 px-5 py-2 rounded-md"
                  >
                    <p>Feedback </p>
                    <VscFeedback size={21} />
                  </Link> */}

                  <Link
                    href={"/contact"}
                    className="flex items-center justify-between gap-x-2 text-textBody cursor-pointer font-[600] w-[250px] hover:bg-accent-light transition-all ease-in-out duration-200 bg-opacity-2 px-5 py-2 rounded-md"
                  >
                    <p>Support </p>
                    <MdContactSupport size={21} />
                  </Link>

                  <div
                    onClick={() => SignOut()}
                    className="flex items-center justify-between gap-x-2 text-accent cursor-pointer font-[600] w-[250px] hover:bg-accent-light transition-all ease-in-out duration-200 bg-opacity-2 px-5 py-2 rounded-md"
                  >
                    <p>Sign Out </p>
                    <GoSignOut size={21} />
                  </div>
                </div>
              </Popover.Panel>
            </Transition>
          </>
        )}
      </Popover>
    </div>
  );
};

export default Notification;