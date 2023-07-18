import React from 'react';
import Image from 'next/image';

// Icons
import { AiFillApple } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";

// Components
import { ButtonWithIcon } from '../ buttons';

// Assets
import Photo from '../../../public/images/landing/apps-download.png';


const Downloads = ({ scroll }:any) => {
  return (
    <section ref={scroll.targetRef} className="flex items-center justify-center py-[100px]">
      <div className="bg-accent max-w-[1440px] w-[85%] h-[700px] rounded-br-[50px] rounded-tl-[50px] flex items-center justify-between px-[5%]">
        <div className='w-[50%] '>
          <h1 className='text-h1 font-[800] mb-7 text-primary'>
            Available For iOS & <br />
            Android Devices
          </h1>
          <p className='text-[19px] text-primary mb-10'>
            AFANotes makes integration fast and simple with one uniform
            application compatible with both iOS and Android devices. So, you
            can start sending notes in seconds.
          </p>
          <div className='flex items-center space-x-5'>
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
        </div>
        <div>
          <div className='w-[440px] h-[440px] bg-primary rounded-full'>
            <Image src={Photo} width={440} alt='App Mock up for IOS and Android' className='transform scale-[1.3]'/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Downloads;
