"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

// Assets
import smartphone1 from "../../../public/images/landing/Smartphone-dark-mockup-11-Recovered9282 1.png";
import smartphone2 from "../../../public/images/landing/Smartphone-dark-mockup-11-Recovered34543 1.png";
import smartphone3 from "../../../public/images/landing/Smartphone-dark-mockup-11-Recovered34543 3.png";

// components
import { Divider } from "@mantine/core";
import { BasicButton } from "../buttons";

const Steps = ({ scroll }: any) => {
  return (
    <section
      id="solutions"
      ref={scroll.targetRef}
      className="flex  items-center justify-center"
    >
      <div className="py-[80px] flex flex-col items-center justify-center max-w-[1340px] w-[95%] lg:w-[85%] lg:gap-y-[100px]">
        <div className="flex flex-col justify-center items-center space-y-3">
          <h2 className="text-[24px] sm:text-[31px] text-black font-[700] text-center leading-[30px]">
            Here’s How AFAnotes Makes Keep Up Easy
          </h2>
          <Divider
            size={"7px"}
            color="#EA4E43"
            className="rounded-full w-[70%]"
          />
        </div>
        <div className="w-full flex flex-col items-center justify-center py-[30px] space-y-5 lg:py-[10px] lg:space-y-0">
          <div className="flex items-center flex-col justify-start relative h-fit w-full space-y-10 sm:mt-[30px] lg:flex-row lg:space-y-0 lg:justify-between lg:h-[600px] ">
            <div className="flex flex-col items-center sm:items-start justify-center gap-y-[20px] lg:justify-end">
              <h4 className="text-[21px] sm:text-start sm:text-[32px] font-[700] text-black-light mb-3">
                1. Real-Time Note Relays
              </h4>
              <p className="text-textBody sm:w-[90%] text-[16px] xs:text-[17px] sm:text-[23px] text-center sm:text-start ">
                Let teamwork and collaboration thrive with a fast and secure way
                to share updates in real-time for everything from scheduling
                meetings to major company updates.
              </p>
            </div>
            <Image
              src={smartphone1}
              alt="Afa Notes app screenshot"
              height={750}
              blurDataURL="/images/landing/Smartphone-dark-mockup-11-Recovered9282 1.png"
            />
          </div>

          <div className="flex items-center flex-col justify-start relative h-fit w-full space-y-10 lg:flex-row-reverse lg:space-y-0 lg:justify-between gap-x-10 lg:h-[600px]">
            <div className="flex flex-col items-center sm:items-start justify-center gap-y-[20px]">
              <h4 className="text-[21px] sm:text-start sm:text-[32px] font-[700] text-black-light mb-3">
                2. Automated Checklist
              </h4>
              <p className="text-textBody sm:w-[90%] text-[16px] xs:text-[17px] sm:text-[23px] text-center sm:text-start lg:w-[80%]">
                No need to waste time putting together your daily to-do list.
                AFAnotes allows you to streamline daily tasks using unread
                digital sticky notes. So you can get straight to business fast.
              </p>
            </div>
            <Image
              src={smartphone2}
              alt="Afa Notes app screenshot"
              width={520}
            />
          </div>

          <div className="flex items-center flex-col justify-start relative h-fit w-full space-y-10 lg:flex-row lg:space-y-0 lg:justify-between lg:h-[600px]">
            <div className="flex flex-col items-center sm:items-start justify-center gap-y-[20px]">
              <h4 className="text-[21px] sm:text-start sm:text-[32px] font-[700] text-black-light mb-3">
                3. Built-In Notifications
              </h4>
              <p className="text-textBody sm:w-[90%] text-[16px] xs:text-[17px] sm:text-[23px] text-center sm:text-start lg:w-[80%]">
                Stay in the loop with automatic notifications each time you get
                a new piece of important information.
              </p>
            </div>
            <Image
              src={smartphone3}
              alt="Afa Notes app screenshot"
              width={520}
            />
          </div>
        </div>
        <BasicButton link="/signup" label="Try AFA Risk-Free" />
      </div>
    </section>
  );
};

export default Steps;
