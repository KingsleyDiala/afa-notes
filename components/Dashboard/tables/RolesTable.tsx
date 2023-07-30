import React, {useState, useRef} from 'react';

// Hooks
import { useClickOutside } from '@mantine/hooks';

// Component
import { ButtonFilled } from '../buttons';
import { Input, Divider, Transition } from "@mantine/core";
import Image from 'next/image';

// Icon
import { HiMagnifyingGlass } from 'react-icons/hi2';
import { MdKeyboardArrowDown } from 'react-icons/md';
import { AiOutlineCheck } from 'react-icons/ai';

// Assets
import image from '@/public/images/dashboard/profile/placeholder.png';

// Array
const data: number[] = [1,2,3,4]

const AdminDropDown = () => {
  return (
    <div className="flex flex-col justify-center items-start w-[90vw] h-fit px-3 xs:px-5 py-5 bg-primary rounded-xl shadow-[0px_0px_5px_1px_rgba(0,0,0,0.4)] gap-y-5 sm:w-[360px]">
      <div className="flex flex-col items-start justify-center cursor-pointer xs:gap-y-1">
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

      <Divider w={'100%'}  size={'xs'} orientation='horizontal'/>

      <div className="flex flex-col items-start justify-center cursor-pointer xs:gap-y-1">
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

      <p className="text-[13px] text-accent cursor-pointer ">Remove</p>
    </div>
  );
}

const RolesTable = () => {
  const [menuStates, setMenuStates] = useState<{ [key: string]: boolean }>({});
  const refs:any = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Function to handle the menu click for each item in the loop
  const handleMenuClick = (key: string) => {
    setMenuStates((prevStates) => ({ ...prevStates, [key]: !prevStates[key] }));
  };

  // Function to register the click outside ref for each item in the loop
  const RegisterClickOutsideRef: any = (key:any) => {
    refs[key] = useClickOutside(() =>
      setMenuStates((prevStates) => ({ ...prevStates, [key]: false }))
    );
  };

  // UseClickOutside triggers this function to set state to false


  return (
    <div className="w-full flex flex-col gap-y-5 md:gap-y-10">
      <div className="flex flex-col justify-center gap-y-5 sm:flex-row sm:justify-between">
        <ButtonFilled link="#" label="Add Members" />
        <Input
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
        {[1, 2, 3, 4].map((item, index) => {
          const key = `menu-${index}`;
          const isMenuOpen = menuStates[key] || false;
          <RegisterClickOutsideRef key={key} />;
          return (
            <div key={key}>
              <Divider w={"100%"} />
              <div className="flex w-full items-center justify-between py-7">
                <div className="flex items-center gap-x-2 lg:gap-x-4">
                  <Image
                    src={image}
                    alt="User Photo"
                    width={45}
                    height={45}
                    className="sm:w-[50px]"
                  />
                  <div className="flex flex-col justify-start items-start">
                    <p className="font-[600] text-[15px] md:text-[19px]">
                      Wade Warren
                    </p>
                    <p className="text-[12px] text-textBody md:text-[15px]">
                      wade563@gmail.com
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <div
                    onClick={() => handleMenuClick(key)}
                    className="flex items-center gap-x-1 cursor-pointer"
                  >
                    <p className="text-[13px] lg:text-[19px]">Admin</p>
                    <MdKeyboardArrowDown size={20} />
                  </div>
                  <Transition
                    mounted={isMenuOpen}
                    transition="scale-y"
                    duration={400}
                    timingFunction="ease"
                  >
                    {(styles) => (
                      <div
                        className="absolute top-6 right-0 z-[10]" ref={(ref) => (refs[key] = ref)}
                        style={styles}
                      >
                        <AdminDropDown />
                      </div>
                    )}
                  </Transition>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RolesTable