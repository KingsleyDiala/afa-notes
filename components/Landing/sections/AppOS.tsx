import React from "react";
import Image from "next/image";

// Icons
import { AiFillApple } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";

// Components
import { ButtonWithIcon } from "../buttons";

// Assets
import Photo from "../../../public/images/landing/apps-download.png";

const Downloads = ({ scroll }: any) => {
  return (
    <section
      id="downloads"
      ref={scroll.targetRef}
      className=" flex items-center justify-center py-[50px]"
    >
      <div className="bg-accent max-w-[1440px] w-[95%] h-fit lg:h-[700px] rounded-br-[50px] rounded-tl-[50px] flex flex-col items-center justify-between px-[5%] py-[15%] sm:py-[80px] space-y-8 lg:flex-row">
        <div className="w-full ">
          <h1 className="text-[25px] xs:text-[34px] xs:mb-4 font-[800] text-center mb-3 text-primary leading-[40px] sm:text-[48px] sm:leading-[1.3] md:text-[48px] lg:text-start">
            Available For iOS & <br />
            Android Devices
          </h1>
          <p className="text-[16px] text-center text-primary sm:text-[22px] lg:text-start lg:w-[80%]">
            AFAnotes makes integration fast and simple with one uniform
            application compatible with both iOS and Android devices. So, you
            can start sending notes in seconds.
          </p>
          <div className=" items-center space-x-5 w-full hidden">
            <ButtonWithIcon
              link="#"
              label="Apple App Store"
              icon={<AiFillApple size={25} color="black" />}
            />
            <ButtonWithIcon
              link="#"
              label="Google App Store"
              icon={<FcGoogle size={25} color="black" />}
            />
          </div>
          <div className="lg:flex items-center justify-start space-x-1 xs:space-x-3 w-full sm:space-x-[30px] hidden lg:mt-[40px]">
            <ButtonWithIcon
              link="#"
              label="Apple App Store"
              icon={
                <AiFillApple
                  size={20}
                  color="black"
                  className="xs:transform xs:scale-[1.1]"
                />
              }
            />
            <ButtonWithIcon
              link="#"
              label="Google App Store"
              icon={
                <FcGoogle
                  size={20}
                  color="black"
                  className="xs:transform xs:scale-[1.1]"
                />
              }
            />
          </div>
        </div>
        <div>
          <div className="w-[280px] h-[280px] sm:w-[391px] sm:h-[391px] bg-primary rounded-full relative lg:w-[463px] lg:h-[463px]">
            <Image
              src={'/images/landing/apps-download.png'}
              alt="App Mock up for IOS and Android"
              className="transform scale-[1] ml-[-10px] sm:w-[100%] sm:h-[auto] sm:scale-[1.1] lg:scale-[1.3]"
              fill
              blurDataURL={'/images/landing/apps-download.png'}
              placeholder="blur"
              sizes="100%"
            />
          </div>
        </div>
        <div className="flex items-center justify-center space-x-1 xs:space-x-3 w-full sm:space-x-[30px] lg:hidden">
          <ButtonWithIcon
            link="#"
            label="Apple App Store"
            icon={
              <AiFillApple
                size={20}
                color="black"
                className="xs:transform xs:scale-[1.1]"
              />
            }
          />
          <ButtonWithIcon
            link="#"
            label="Google App Store"
            icon={
              <FcGoogle
                size={20}
                color="black"
                className="xs:transform xs:scale-[1.1]"
              />
            }
          />
        </div>
      </div>
    </section>
  );
};

export default Downloads;
