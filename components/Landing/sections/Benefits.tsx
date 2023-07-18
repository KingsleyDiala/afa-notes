import React from 'react'
import Image from 'next/image';
// Assets
import Mute from '../../../public/images/icons/mdi_mute.png';
import Synchronize from '../../../public/images/icons/data-synchronization 1.png';
import Tap from '../../../public/images/icons/tap 1.png';

const Benefits = ({ scroll }: any) => {
  return (
    <section ref={scroll.targetRef} className="flex justify-center items-center">
      <div className="xl:py-[50px] w-[90%] max-w-[1440px] flex justify-center items-center flex-col">
        <h2 className="text-h2 font-semibold mb-4">Top Benefits</h2>
        <p className="text-[19px] text-textBody mb-11">
          Following are the top benefits of using this mobile app.
        </p>
        <div className="flex space-x-5 justify-between items-center w-[85%] h-auto">
          <div className="w-[386px] h-[380px] shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] flex flex-col space-y-4 items-center justify-center px-[20px] py-[40px] rounded-tl-[30px] rounded-br-[30px]">
            <div className="w-[100px] h-[100px] bg-black-light rounded-[45%] flex justify-center items-center mb-4">
              <Image src={Mute} alt="Mute Icon" width={55} height={55} />
            </div>
            <h3 className="text-h4 font-[500]">Quite The Noise</h3>
            <p className="text-textBody text-center w-[90%]">
              Boost productivity and abolish stress with fewer crowded
              communication channels. All your must-read messages, all in one
              place.
            </p>
          </div>

          <div className="w-[386px] h-[380px] shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] flex flex-col space-y-4 items-center justify-center px-[20px] py-[40px] rounded-tl-[30px] rounded-br-[30px]">
            <div className="w-[100px] h-[100px] bg-black-light rounded-[45%] flex justify-center items-center mb-4">
              <Image src={Synchronize} alt="Mute Icon" width={55} height={55} />
            </div>
            <h3 className="text-h4 font-[500]">Stay In Sync</h3>
            <p className="text-textBody text-center w-[90%]">
              Track, manage, and organize important messages with one
              streamlined platform at your fingertips.
            </p>
          </div>

          <div className="w-[386px] h-[380px] shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] flex flex-col space-y-4 items-center justify-center px-[20px] py-[40px] rounded-tl-[30px] rounded-br-[30px]">
            <div className="w-[100px] h-[100px] bg-black-light rounded-[45%] flex justify-center items-center mb-4">
              <Image src={Tap} alt="Mute Icon" width={55} height={55} />
            </div>
            <h3 className="text-h4 font-[500]">Scale With Ease</h3>
            <p className="text-textBody text-center w-[90%]">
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
