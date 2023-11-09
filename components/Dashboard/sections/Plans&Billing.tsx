'use client'
import React from 'react';
// Import components here
import { Tab } from "@headlessui/react";
import { PlanSelector, Payment, BillingInfo } from '../layouts/widgets';

interface Props {
  // Define props here
}

const PlansAndBilling: React.FC<Props> = (props) => {

  return (
    <div className=" w-[100%]">
      <Tab.Group>
        <Tab.List className={"flex gap-x-1 mb-5"}>
          <Tab className={"focus:outline-none"}>
            {({ selected }) => (
              <div
                className={`flex gap-x-2${
                  selected
                    ? "w-[140px] xs:w-fit py-2 xs:px-4 xs:text-[17px] border-[1px] xs:py-4 border-accent bg-primary text-accent rounded-md"
                    : "w-[140px] py-2 xs:w-fit xs:px-4 xs:text-[17px] xs:py-4 border-[1px] border-light text-black rounded-md"
                }`}
              >
                Subscription <span className="hidden xs:flex"> Details</span>
              </div>
            )}
          </Tab>
          <Tab className={"focus:outline-none"}>
            {({ selected }) => (
              <div
                className={`flex gap-x-2${
                  selected
                    ? "w-[140px] xs:w-fit py-2 xs:px-4 xs:text-[17px] border-[1px] xs:py-4 border-accent bg-primary text-accent rounded-md"
                    : "w-[140px] py-2 xs:w-fit xs:px-4 xs:text-[17px] xs:py-4 border-[1px] border-light text-black rounded-md"
                }`}
              >
                Account Details
              </div>
            )}
          </Tab>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            <div className="flex flex-col gap-y-5 items-center w-full">
              <PlanSelector />
              <div className="flex flex-col gap-y-5 items-center lg:flex-row w-full md:gap-x-4 md:items-start lg:gap-x-8 ">
                <Payment />
                <BillingInfo />
              </div>
            </div>
          </Tab.Panel>
          <Tab.Panel>Account Details</Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
};

export default PlansAndBilling;
