'use client';

import React from 'react';

// Components
import Invite from '@/components/Dashboard/forms/invite';


const Page = () => {

  return (
    <>
      <div className="min-h-[calc(100vh-120px)] bg-primary rounded-xl px-2 py-5 sm:px-5 sm:py-10 md:px-10">
        <div>
          <h4 className="font-[700] text-center text-[23px] mb-3 sm:text-[25px] sm:text-left">
            Invite Members
          </h4>
          <p className="text-[18px] text-textBody text-center mb-10 sm:text-[22px] sm:text-left">
            Add teammates by email
          </p>
          <Invite />
        </div>
      </div>
    </>
  );
}

export default Page;