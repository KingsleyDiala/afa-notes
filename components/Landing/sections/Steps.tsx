import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Assets
import smartphone1 from '../../../public/images/landing/Smartphone-dark-mockup-11-Recovered9282 1.png'
import smartphone2 from "../../../public/images/landing/Smartphone-dark-mockup-11-Recovered34543 1.png";
import smartphone3 from "../../../public/images/landing/Smartphone-dark-mockup-11-Recovered34543 3.png";

// components
import { Divider } from '@mantine/core';
import { BasicButton } from '../ buttons';

const Steps = ({ scroll }:any) => {
  return (
    <section ref={scroll.targetRef} className="flex  items-center justify-center">
      <div className="py-[100px] flex flex-col items-center justify-center space-y-[20px] max-w-[1440px] xl:w-[85%] w-[90%]">
        <div className="flex flex-col justify-center items-center space-y-3">
          <h2 className="text-[40px] text-black font-[700]">
            Here’s How AFAnotes Makes Keep Up Easy
          </h2>
          <Divider
            size={"7px"}
            color="#EA4E43"
            className="rounded-full w-[80%]"
          />
        </div>
        <div className="w-full flex flex-col items-center justify-center py-[30px] space-y-5">
          <div className="flex items-center justify-start relative h-[500px] w-full">
            <div className="w-[50%]">
              <h4 className="text-h2 font-[700] text-black-light mb-5">
                1. Real-Time Note Relays
              </h4>
              <p className="text-textBody text-[22px] ml-10">
                Let teamwork and collaboration thrive with a fast and secure way
                to share updates in real-time for everything from scheduling
                meetings to major company updates.
              </p>
            </div>
            <Image
              className=" absolute right-[-10px] top-[0px]"
              src={smartphone1}
              alt="Afa Notes app screenshot"
              width={480}
            />
          </div>

          <div className="flex items-center justify-end relative h-[500px] w-full">
            <div className="w-[50%] mt-[10rem]">
              <h4 className="text-h2 font-[700] text-black-light mb-5">
                2. Automated Checklist
              </h4>
              <p className="text-textBody text-[22px] ml-10">
                No need to waste time putting together your daily to-do list.
                AFANotes allows you to streamline daily tasks using unread
                digital sticky notes. So you can get straight to business fast.
              </p>
            </div>
            <Image
              className=" absolute left-[-2rem] top-[0px]"
              src={smartphone2}
              alt="Afa Notes app screenshot"
              width={520}
            />
          </div>

          <div className="flex items-center justify-start relative h-[500px] w-full ">
            <div className="w-[50%] mt-[10rem]">
              <h4 className="text-h2 font-[700] text-black-light mb-5">
                3. Built-In Notifications
              </h4>
              <p className="text-textBody text-[22px] ml-10">
                Stay in the loop with automatic notifications each time you get
                a new piece of important information.
              </p>
            </div>
            <Image
              className=" absolute right-[-10px] top-[0px] z-[-1]"
              src={smartphone3}
              alt="Afa Notes app screenshot"
              width={520}
            />
          </div>
        </div>
        <BasicButton link="/try" label="Try AFA Risk-Free" />
      </div>
    </section>
  );
}

export default Steps
