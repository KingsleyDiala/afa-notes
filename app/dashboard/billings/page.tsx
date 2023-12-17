import React from 'react';
// Import components here
import { PlansAndBilling } from '@/components/Dashboard/sections';

const Page = () => {
  return (
    <div className=" w-[100%] flex items-center justify-center rounded-xl ">
      <div className="flex flex-col justify-center items-center w-[100%] py-[30px] gap-y-10 sm:items-start sm:py-[40px]">
        <div>
          <h4 className="font-[700] text-left text-[23px] mb-3 sm:text-[25px] sm:text-left">
            Plans & Billings
          </h4>
        </div>
        <PlansAndBilling />
      </div>
    </div>
  );
}

export default Page;