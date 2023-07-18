import React from 'react';

// Components
import { BasicButton } from '../ buttons';
import { Divider } from '@mantine/core';

const Testimonials = ({ scroll }:any) => {
  return (
    <section ref={scroll.targetRef} className="flex items-center justify-center">
      <div className="flex flex-col items-center justify-center max-w-[1440px] w-[90%] h-fit">
        <div className="flex flex-col justify-center items-center">
          <h3 className="text-h3 font-[700]">Let's talk</h3>
          <p className="mb-8">Get more done faster together.</p>
          <BasicButton link="#" label="Contact Sales" styles={"py-[10px]"} />
          <div className="flex flex-col justify-center items-center space-y-3 mt-10">
            <h2 className="text-[40px] text-black font-[700]">
              Hear From Our Users
            </h2>
            <Divider
              size={"7px"}
              color="#EA4E43"
              className="rounded-full w-[60%]"
            />
          </div>
        </div>

        <div className="flex items-center space-x-5 mt-20">
          <div className="max-w-[400px] w-[400px] min-h-[440px] flex flex-col justify-between shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] rounded-3xl px-8 py-10">
            <div>
              <div className="flex items-center space-x-3 mb-5">
                <div className="w-[78px] h-[78px] rounded-full border-[2px] border-black p-1">
                  <img
                    src="/images/landing/testimonials/Ellipse 1.png"
                    alt="Image of a client"
                  />
                </div>
                <p className="font-[700] text-[19px]">Weni Chonson</p>
              </div>
              <p className="text-textBody text-[19px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sagittis, cursus aliquet dignissim enim. Lobortis ultrices
                purus, aliquam fames enim, proin integer leo. Vitae elit massa
                sed.
              </p>
            </div>
            <div>
              <p className="font-[700] text-[14px]">From USA</p>
              <Divider
                size={4}
                color="#EA4E43"
                className="w-[30%] rounded-full"
              />
            </div>
          </div>

          <div className="max-w-[400px] w-[400px] min-h-[440px] flex flex-col justify-between shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] rounded-3xl px-8 py-10">
            <div>
              <div className="flex items-center space-x-3 mb-5">
                <div className="w-[78px] h-[78px] rounded-full border-[2px] border-black p-1">
                  <img
                    src="/images/landing/testimonials/Ellipse 2.png"
                    alt="Image of a client"
                  />
                </div>
                <p className="font-[700] text-[19px]">Miekie Alli</p>
              </div>
              <p className="text-textBody text-[19px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sagittis, cursus aliquet dignissim enim. Lobortis ultrices
                purus, aliquam fames enim, proin integer leo. Vitae elit massa
                sed integer lectus iaculis fringilla at in.
              </p>
            </div>
            <div>
              <p className="font-[700] text-[14px]">From UK</p>
              <Divider
                size={4}
                color="#EA4E43"
                className="w-[30%] rounded-full"
              />
            </div>
          </div>

          <div className="max-w-[400px] w-[400px] min-h-[440px] flex flex-col justify-between shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] rounded-3xl px-8 py-10">
            <div>
              <div className="flex items-center space-x-3 mb-5">
                <div className="w-[78px] h-[78px] rounded-full border-[2px] border-black p-1">
                  <img
                    src="/images/landing/testimonials/Ellipse 3.png"
                    alt="Image of a client"
                  />
                </div>
                <p className="font-[700] text-[19px]">Alena Jonson</p>
              </div>
              <p className="text-textBody text-[19px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sagittis, cursus aliquet dignissim enim. Lobortis ultrices
                purus, aliquam fames enim.
              </p>
            </div>
            <div>
              <p className="font-[700] text-[14px]">From China</p>
              <Divider
                size={4}
                color="#EA4E43"
                className="w-[30%] rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
