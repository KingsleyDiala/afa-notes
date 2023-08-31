"use client";
import React, { useState, useRef } from "react";

// Hooks
import { useClickOutside } from "@/helpers/hooks";
import { useRedux } from "@/helpers/hooks";

// Component
import { Input, Divider, Transition, UnstyledButton, Box } from "@mantine/core";
import Image from "next/image";
import { AddMember } from "../forms/modals";
import { Transition as HeadlessTransition } from "@headlessui/react";

// Icon
import { HiMagnifyingGlass } from "react-icons/hi2";
import { MdKeyboardArrowDown } from "react-icons/md";
import { AiOutlineCheck } from "react-icons/ai";

// Assets


// Array
const data: number[] = [1, 2, 3, 4];

// import Types
import { UsersType } from "@/types";
import { LoggedInUserType } from "@/types";

interface DefaultUsers {
  value: string;
  label: string;
}

const AdminDropDown = ({ user }: { user: UsersType | null }) => {
  const { selector, dispatch } = useRedux();

  const loggedInUser: LoggedInUserType | null = selector(
    (state) => state.App.Auth.loggedInUser
  );

  // Check if the user object is the current logged in user
  const isUserLoggedIn: boolean =
    user?._id === loggedInUser?.personalInfo?.userId;

  return (
    <div className="flex flex-col justify-center items-start w-[90vw] h-fit px-3 xs:px-5 py-5 bg-primary rounded-xl shadow-[0px_0px_5px_1px_rgba(0,0,0,0.2)] gap-y-5 sm:w-[360px]">
      <UnstyledButton>
        <div className="flex flex-col items-start justify-center xs:gap-y-1">
          <div className="flex items-center gap-x-5">
            <p className="text-[15px] font-[600]">Admin</p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[13px] text-textBody text-start w-[90%]">
              Can change workspace settings and invite new members to the
              workspace.
            </p>
            <AiOutlineCheck size={18} />
          </div>
        </div>
      </UnstyledButton>

      <Divider w={"100%"} size={"xs"} orientation="horizontal" />

      {!isUserLoggedIn && (
        <UnstyledButton>
          <div className="flex flex-col items-start justify-center xs:gap-y-1">
            <div className="flex items-center gap-x-5">
              <p className="text-[15px] font-[600]">Member</p>
              <p className="text-[10px]">Plus Plan</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-[13px] text-textBody text-start">
                Can change workspace settings and invite new members to the
                workspace.
              </p>
              <AiOutlineCheck size={18} className="hidden" />
            </div>
          </div>
        </UnstyledButton>
      )}

      <UnstyledButton disabled={user?.role === "superadmin" ? true : false}>
        <p className="text-[13px] text-accent ">Remove</p>
      </UnstyledButton>
    </div>
  );
};

const RolesTable = () => {

  const [menuStates, setMenuStates] = useState<{ [key: string]: boolean }>({});
  const refs: any = useRef<{ [key: string]: HTMLDivElement | null }>({});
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

  // Function to handle the menu click for each item in the loop
  const handleMenuClick = (key: string) => {
    setMenuStates((prevStates) => ({ ...prevStates, [key]: !prevStates[key] }));
  };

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
        <HeadlessTransition
          show={filteredUsers && filteredUsers.length > 0}
          enter="transition-opacity duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-0"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          {filteredUsers &&
            filteredUsers.map((item: any, index) => {
              const key = `menu-${index}`;
              const isMenuOpen = menuStates[key] || false;
              return (
                <div key={key} className=" transition-all duration-300 ease-in-out">
                  <Divider w={"100%"} />
                  <div className="flex w-full items-center justify-between py-7">
                    <div className="flex items-center gap-x-2 lg:gap-x-4">
                      <Image
                        src={item.image.imageURL}
                        alt="User Photo"
                        width={45}
                        height={45}
                        className="sm:w-[50px] rounded-full"
                      />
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
                      <div
                        onClick={() => handleMenuClick(key)}
                        className="flex items-center gap-x-1 cursor-pointer"
                      >
                        <p className="text-[13px] lg:text-[19px]">
                          {item.role.charAt(0).toUpperCase() +
                            item.role.slice(1)}
                        </p>
                        <MdKeyboardArrowDown size={20} />
                      </div>
                      <Transition
                        mounted={isMenuOpen}
                        transition="scale-y"
                        duration={200}
                        timingFunction="ease"
                      >
                        {(styles) => (
                          <div
                            className="absolute top-6 right-0 z-[10]"
                            ref={(ref) => (refs[key] = ref)}
                            style={styles}
                          >
                            <AdminDropDown user={item} />
                          </div>
                        )}
                      </Transition>
                    </div>
                  </div>
                </div>
              );
            })}
        </HeadlessTransition>

        <HeadlessTransition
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
        </HeadlessTransition>
      </div>
    </div>
  );
};

export default RolesTable;
