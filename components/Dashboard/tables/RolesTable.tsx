import React from 'react';

// Component
import { ButtonFilled } from '../buttons';
import { Input, Divider } from "@mantine/core";
import Image from 'next/image';

// Icon
import { HiMagnifyingGlass } from 'react-icons/hi2';
import { MdKeyboardArrowDown } from 'react-icons/md';

// Assets
import image from '@/public/images/dashboard/profile/placeholder.png'

const RolesTable = () => {
  return (
    <div className="w-full flex flex-col gap-y-5 md:gap-y-10">
      <div className="flex flex-col justify-center gap-y-5 sm:flex-row sm:justify-between">
        <ButtonFilled link="#" label="Add Members" />
        <Input
          rightSection={<HiMagnifyingGlass className="opacity-30 md:transform md:scale-[1.2]" size={18} />}
          placeholder="Search by email or name"
          radius={"xl"}
          size='lg'
          className='lg:w-[450px]'
        />
      </div>
      <div>
        <div className="flex w-full items-center justify-between py-5">
          <p className="text-[19px] opacity-70">User</p>
          <p className="text-[19px] opacity-70">Access level</p>
        </div>
        {[1, 2, 3, 4].map((item, index) => (
          <div key={index}>
            <Divider w={"100%"} />
            <div className="flex w-full items-center justify-between py-7">
              <div className='flex items-center gap-x-2 lg:gap-x-4'>
                <Image src={image} alt="User Photo" width={45} height={45} className='sm:w-[50px]' />
                <div className='flex flex-col justify-start items-start'>
                  <p className="font-[600] text-[15px] md:text-[19px]">Wade Warren</p>
                  <p className='text-[12px] opacity-50 md:text-[15px]'>wade563@gmail.com</p>
                </div>
              </div>
              <div className='flex items-center gap-x-1 cursor-pointer'>
                <p className='text-[13px] lg:text-[19px]'>Admin</p>
                <MdKeyboardArrowDown size={20}/>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RolesTable