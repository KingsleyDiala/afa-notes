import React from 'react'
import Image from 'next/image';

// Components
import { BasicButton } from '../ buttons';

// Assets
import photo from '../../../public/images/landing/Smartphone-dark-mockup- 1.png'

const Hero = ({scroll}:any) => {
  return (
    <section ref={scroll.targetRef} className="h-[700px] w-full xl:px-[100px] flex items-center justify-center ">
      <div className=" max-w-[1550px] w-[90%] flex items-center justify-between h-full relative">
        <div className=" w-[50%] gap-y-10">
          <h1 className="font-[800] text-h1 mb-5">
            Keep Your Organization <br /> In The Loop
          </h1>
          <p className="text-[19px] xl:w-[80%] text-textBody mb-9">
            Faster Communication, Fewer “Unread” Messages: Work Smarter With
            AFANotes
          </p>
          <BasicButton label="Try AFA Risk-Free" link="/try" />
        </div>
        <div className="relative h-full w-[50%] flex items-center justify-center">
          <div className="n w-[511px] h-[511px] bg-accent rounded-full">
            <Image
              priority
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 xl:scale-[.85] ml-10 mt-8"
              alt="Image of Afa Note app"
              src={photo}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
