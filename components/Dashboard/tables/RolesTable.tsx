"use client";
import React, { useState, useEffect, Fragment } from "react";

// Hooks
import { useRedux } from "@/helpers/hooks";

// Component
import { Input, Divider, Box } from "@mantine/core";
import Image from "next/image";
import { AddMember } from "../forms/modals";
import { Transition, Popover } from "@headlessui/react";
import RoleSelector from "./RoleSelector";

// Icon
import { HiMagnifyingGlass } from "react-icons/hi2";
import { MdKeyboardArrowDown } from "react-icons/md";

// import Types
import { UsersType } from "@/types";

interface DefaultUsers {
  value: string;
  label: string;
}

const RolesTable = () => {

  const [menuStates, setMenuStates] = useState<{ [key: string]: boolean }>({});
  const { selector } = useRedux();

  // Users in company
  const users: UsersType[] | undefined = selector(
    (state) => state.App.Auth.loggedInUser?.users
  );
  // Filtered users
  const [filteredUsers, setFilteredUsers] = useState<UsersType[] | undefined>(users)

  const members: DefaultUsers[] = [];

  //Save all user email to data
  if (users) {
    users?.map((user) => {
      members.push({ value: user.email, label: user.email });
    });
  }

  // Handle search filter
  const handleSearch = (value: React.ChangeEvent<HTMLInputElement>) => {
    const query: string = value.target.value;

    const search: UsersType[] | undefined = users?.filter(
      (obj) =>
        obj.fullname.includes(query) ||
        obj.displayName.includes(query) ||
        obj.email.includes(query)
    );
    // Set search
    setFilteredUsers(search);
  }

  useEffect(() => {
    setFilteredUsers(users)
  }, [users])

  return (
    <div className="w-full flex flex-col gap-y-5 md:gap-y-10">
      <div className="flex flex-col justify-center gap-y-5 sm:flex-row sm:justify-between">
        {members && <AddMember members={members} />}
        <Input
          onChange={(value) => handleSearch(value)}
          rightSection={
            <HiMagnifyingGlass
              className="opacity-30 md:transform md:scale-[1.2]"
              size={18}
            />
          }
          placeholder="Search by email or name"
          radius={"xl"}
          size="lg"
          className="lg:w-[450px]"
        />
      </div>
      <div>
        <div className="flex w-full items-center justify-between py-5">
          <p className="text-[19px] opacity-70">User</p>
          <p className="text-[19px] opacity-70">Access level</p>
        </div>
        <Transition
          show={filteredUsers && filteredUsers.length > 0}
          enter="transition-opacity duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          {filteredUsers &&
            filteredUsers.map((item: any, index) => {
              const key = `menu-${index}`;
              const isMenuOpen = menuStates[key] || false;
              return (
                <div
                  key={key}
                  className=" transition-all duration-300 ease-in-out"
                >
                  <Divider w={"100%"} />
                  <div className="flex w-full items-center justify-between py-7">
                    <div className="flex items-center gap-x-2 lg:gap-x-4">
                      <div className="h-[45px] w-[45px] rounded-full relative overflow-hidden flex justify-center items-center cursor-pointer bg-gray-light">
                        <Image
                            src={item.image.imageURL}
                            alt="User Photo"
                            width={45}
                            height={45}
                            priority={true}
                            className="object-cover" // Ensures the image covers the available space without stretching.
                        />
                      </div>
                      <div className="flex flex-col justify-start items-start">
                        <p className="font-[600] text-[15px] md:text-[19px]">
                          {item.fullname}
                        </p>
                        <p className="text-[12px] text-textBody md:text-[15px]">
                          {item.email}
                        </p>
                      </div>
                    </div>
                    <div className="relative">
                      <Popover className="relative">
                        {({ open }) => (
                          <>
                            <Popover.Button
                              className={`
                ${open ? "text-white" : "text-white/90"}
                group inline-flex items-center rounded-md bg-orange-700 px-3 py-2 text-base font-medium hover:text-white focus:outline-none`}
                            >
                              <span className="text-[13px] lg:text-[17px]">
                                {item.role === "superadmin"
                                  ? "Super Admin"
                                  : item.role.charAt(0).toUpperCase() +
                                    item.role.slice(1)}
                              </span>
                              <MdKeyboardArrowDown
                                className={`${
                                  open
                                    ? "text-orange-300"
                                    : "text-orange-300/70"
                                }
                  ml-2 h-5 w-5 transition duration-150 ease-in-out group-hover:text-orange-300/80`}
                                aria-hidden="true"
                              />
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
                              <Popover.Panel className="absolute right-0 z-10 mt-0 w-fit max-w-sm  transform px-4 sm:px-0 lg:max-w-fit">
                                <RoleSelector user={item} />
                              </Popover.Panel>
                            </Transition>
                          </>
                        )}
                      </Popover>
                    </div>
                  </div>
                </div>
              );
            })}
        </Transition>

        <Transition
          show={filteredUsers && filteredUsers.length < 1}
          enter="transition-opacity duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-0"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div>
            <Divider w={"100%"} />
            <div className="flex w-full items-center justify-between py-7">
              <Divider
                w={"100%"}
                my="xs"
                variant="dashed"
                labelPosition="center"
                label={
                  <>
                    <HiMagnifyingGlass size={12} />
                    <Box ml={5}>0 Search results</Box>
                  </>
                }
              />
            </div>
          </div>
        </Transition>
      </div>
    </div>
  );
};

export default RolesTable;
