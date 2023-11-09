import React from 'react';
// Import components here
import PlansAndBilling from '@/components/Dashboard/sections/Plans&Billing';

const Page = () => {
  return (
    <div className="min-h-[calc(100vh-120px)] bg-transparent rounded-xl py-5 md:py-0 sm:px-5 sm:py-10 ">
      <div>
        <h4 className="font-[700] text-left text-[23px] mb-3 sm:text-[25px] sm:text-left">
          Plans & Billings
        </h4>
      </div>
      <PlansAndBilling />
    </div>
  );
}

export default Page;