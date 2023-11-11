import React from 'react';
import { SiVisa } from 'react-icons/si';
import { CiEdit } from 'react-icons/ci';

const Payment:React.FC = () => {
  return (
    <div className="w-full bg-primary py-7 px-3 gap-y-4 flex flex-col items-center rounded-lg max-w-[500px] lg:p-10">
      <h3 className="text-[22px] text-center font-[600] xs:text-[25px]">Payment details</h3>
      <div className="flex items-center gap-x-2 h-[50px] justify-center w-full">
        <SiVisa className="text-[60px] text-[#222357] xs:text-[70px]" />
        <span className="text-[30px] m-0 p-0 font-[800] mb-3 ml-3 opacity-80 xs:text-[40px] xs:mb-6">
          .... .... ....
        </span>
        <p className="opacity-80 xs:text-[18px]">0124</p>
      </div>
      <div className="w-full">
        <p className="cursor-pointer text-accent underline flex items-center justify-center gap-x-2 text-[19px]">
          Update Payment Method <CiEdit className="text-[25px] xs:text-[30px]" />
        </p>
      </div>
      <p className="text-[20px] text-textBody xs:text-[22px]">Next billing date</p>
      <p className="font-[700] text-accent xs:text-[18px] opacity-80">7th July 2023</p>
    </div>
  );
}

export default Payment;