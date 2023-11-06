import React from 'react'
import Image from 'next/image';

// Icons
import { IoVolumeMute } from 'react-icons/io5'
import { LiaSyncSolid } from 'react-icons/lia';
import { PiHandTapLight } from 'react-icons/pi'

const Benefits = ({ scroll }: any) => {
  return (
    <section
      id='benefits'
      ref={scroll.targetRef}
      className=" flex justify-center items-center"
    >
      <div className="py-[30px] xl:py-[50px] w-[95%] max-w-[1440px] flex justify-center items-center flex-col">
        <h2 className="text-[30px] font-semibold mb-1 xs:text-[34px] sm:text-[40px]">
          Top Benefits
        </h2>
        <p className="text-[16px] sm:text-[20px] text-textBody mb-[50px] text-center">
          Following are the top benefits of using this mobile app.
        </p>
        <div className="flex flex-col space-y-5 sm:space-y-0 sm:gap-y-[30px] sm:gap-x-[30px] sm:flex-row sm:justify-center sm:items-center xs:space-y-[30px] sm:space-x-0 sm:flex-wrap justify-center items-center w-full h-auto">
          <div className="w-[280px] xs:w-[90vw] sm:w-[336px] min-h-[260px] xs:min-h-[330px] sm:min-h-[350px] shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] flex flex-col  items-center justify-center px-[10px] xs:px-[20px] py-[20px] xs:py-[40px] rounded-tl-[30px] rounded-br-[30px]">
            <div className="min-w-[75px] xs:w-[95px] xs:h-[95px] relative min-h-[75px] bg-black-light rounded-[45%] flex justify-center items-center mb-1 sm:mb-0">
              <IoVolumeMute
                size={40}
                color="white"
                className="xs:transform xs:scale-[1.1]"
              />
            </div>
            <h3 className="text-[24px] font-[500] mb-2 mt-4">
              Quite The Noise
            </h3>
            <p className="text-textBody text-center text-[16px]">
              Boost productivity and abolish stress with fewer crowded
              communication channels. All your must-read messages, all in one
              place.
            </p>
          </div>

          <div className="w-[280px] sm:min-h-[350px] xs:w-[90vw] min-h-[260px] shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] xs:min-h-[330px] sm:w-[336px] flex flex-col items-center justify-center px-[10px] xs:px-[20px] py-[20px] xs:py-[40px] rounded-tl-[30px] rounded-br-[30px]">
            <div className="min-w-[75px] xs:w-[95px] xs:h-[95px] relative min-h-[75px] bg-black-light rounded-[45%] flex justify-center items-center mb-1 sm:mb-0">
              <LiaSyncSolid
                size={40}
                color="white"
                className="xs:transform xs:scale-[1.1]"
              />
            </div>
            <h3 className="text-[24px] font-[500] mb-2 mt-4">Stay In Sync</h3>
            <p className="text-textBody text-center text-[16px]">
              Track, manage, and organize important messages with one
              streamlined platform at your fingertips.
            </p>
          </div>

          <div className="w-[280px] xs:w-[90vw] sm:min-h-[350px] min-h-[260px] sm:w-[336px] shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] flex flex-col  items-center justify-center px-[10px] xs:px-[20px] xs:min-h-[330px] py-[20px] xs:py-[40px] rounded-tl-[30px] rounded-br-[30px]">
            <div className="min-w-[75px] xs:w-[95px] xs:h-[95px] relative min-h-[75px] bg-black-light rounded-[45%] flex justify-center items-center mb-1 sm:mb-0">
              <PiHandTapLight
                size={40}
                color="white"
                className="xs:transform xs:scale-[1.1]"
              />
            </div>
            <h3 className="text-[24px] font-[500] mb-2 mt-4">
              Scale With Ease
            </h3>
            <p className="text-textBody text-center text-[16px]">
              Compatible with both iOS and Android, our App makes integration
              and implementation fast and efficient.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Benefits;
