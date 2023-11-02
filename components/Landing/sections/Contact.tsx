import React from 'react';
import Image from 'next/image';

// Icons
import { BsCheck2Circle } from 'react-icons/bs';

// Component
import { ContactFrom } from '../forms';

// Assets
import note from '../../../public/images/icons/Table/sticky-notes 2.png'

const Contact = () => {
  return (
    <section className="w-full flex justify-center items-center">
      <div className="w-[90%] py-[50px] max-w-[1340px] flex flex-col gap-y-7 items-center sm:items-start lg:flex-row lg:gap-y-0 lg:gap-x-5 lg:justify-between">
        <div className="flex flex-col gap-y-[30px] lg:w-[50%] lg:max-w-[500px]">
          <div className="text-center flex flex-col gap-y-1 sm:w-full">
            <div className='flex items-center justify-center gap-x-2'>
              <h3 className="text-[28px] font-[700] sm:text-[43px]">
                Let's talk <span className="text-accent">Shop</span>
              </h3>
              <Image src={note} width={100} height={100} alt='sticky note icon' className='w-[26px] h-[26px] sm:w-[30px] sm:h-[30px] lg:w-[40px] lg:h-[40px]' />
            </div>
            <p className="text-[17px] text-textBody sm:text-[25px]">
              Connect With Our Team Today
            </p>
          </div>
          <div className="w-full h-fit flex flex-col items-start gap-y-5 justify-center py-[20px] px-[10px] shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] rounded-2xl xs:py-[30px] sm:px-[20px] lg:min-h-[350px] lg:px-[40px] lg:gap-y-10">
            <div className="flex justify-center gap-x-3 lg:gap-x-5">
              <BsCheck2Circle size={28} className="text-accent min-w-[28px]" />
              <p className="text-[15px] lg:text-[19px]">
                Take a tour of the easy-to-use AFAnotes interface.
              </p>
            </div>

            <div className="flex justify-center gap-x-3 lg:gap-x-5">
              <BsCheck2Circle size={28} className="text-accent min-w-[28px]" />
              <p className="text-[15px] lg:text-[19px]">
                Check out pricing plans and find a solution for your unique
                business needs.
              </p>
            </div>

            <div className="flex justify-center gap-x-3 lg:gap-x-5">
              <BsCheck2Circle size={28} className="text-accent min-w-[28px]" />
              <p className="text-[15px] lg:text-[19px]">
                Learn how our platform can be custom-tailored to meet the
                growing demands of large-scale businesses.
              </p>
            </div>
          </div>
        </div>

        <ContactFrom />
      </div>
    </section>
  );
}

export default Contact;
