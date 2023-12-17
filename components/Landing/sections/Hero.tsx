import React from "react";
import Image from "next/image";

// Components
import { BasicButton } from "../buttons";

// Assets
import photo from "../../../public/images/landing/Smartphone-dark-mockup- 1.png";

const Hero = ({ scroll }: any) => {
  return (
    <section
      ref={scroll.targetRef}
      className="h-fit w-full xl:px-[100px] flex items-center justify-center "
    >
      <div className="py-[30px] max-w-[1550px] w-[90%] flex flex-col items-center justify-between h-full relative sm:space-y-[40px] lg:flex-row lg:space-y-0">
        <div className=" w-full gap-y-10 sm:flex sm:flex-col sm:items-center lg:items-start">
          <h1 className="font-[800] text-[21px] mb-5 sm:mb-0 text-center xs:text-[27px] sm:text-[39px] lg:text-h1 lg:text-left">
            Keep Your Organization <br /> In The Loop
          </h1>
          <p className="text-[16px] xs:text-[19px] text-center xl:w-[80%] text-textBody mb-9 sm:w-[456px] lg:text-left lg:mb-0">
            Faster Communication, Fewer “Unread” Messages: Work Smarter With
            AFAnotes
          </p>
          <div className="hidden lg:block">
            <BasicButton label="Try AFA Risk-Free" link="/signup" />
          </div>
        </div>
        <div className="relative w-full flex items-center justify-center">
          <div className=" w-[280px] xs:w-[328px] h-[280px] xs:h-[328px] sm:w-[427px] sm:h-[427px] bg-accent rounded-full relative mb-[60px] xs:mb-[80px] sm:mb-[110px] lg:w-[511px] lg:h-[511px]">
            <Image
              priority
              className=" transform scale-[.9] xs:scale-[1] sm:scale-[1.1] xl:scale-[.90] ml-4 "
              alt="Image of Afa Note app"
              src={photo}
              blurDataURL={"/images/landing/Smartphone-dark-mockup- 1.png"}
              height={700}
            />
          </div>
        </div>
        <div className="lg:hidden">
          <BasicButton label="Try AFA Risk-Free" link="/signup" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
