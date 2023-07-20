import React, {useRef} from 'react';

// Components
import { BasicButton, ArrowLeft, ArrowRight } from "../ buttons";
import { Divider } from '@mantine/core';


const Testimonials = ({ scroll }: any) => {
  const scrollContainer = useRef<HTMLDivElement>(null);

  const handelScrollLeft = () => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };
  const handleScrollRight = () => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: +300, behavior: "smooth" });
    }
  };


  return (
    <section
      ref={scroll.targetRef}
      className="flex items-center justify-center"
    >
      <div className="flex flex-col items-center justify-center max-w-[1440px] md:w-full w-full h-fit lg:w-[90%]">
        <div className="w-[90%] flex flex-col justify-center items-center">
          <h3 className="md:text-h3 text-[34px] xs:text-[36px] font-[700] sm:text-[36px]">
            Let's talk
          </h3>
          <p className="md:mb-8 text-textBody mb-5 sm:text-[17px]">
            Get more done faster — together.
          </p>
          <BasicButton link="#" label="Contact Sales" styles={"py-[10px]"} />
          <div className="flex flex-col justify-center items-center space-y-3 mt-[30px]">
            <h2 className="md:text-[40px] text-[25px] xs:text-[32px] sm:text-[36px] text-black font-[700]">
              Hear From Our Users
            </h2>
            <Divider
              size={"7px"}
              color="#EA4E43"
              className="rounded-full md:w-[60%] w-[80%]"
            />
          </div>
        </div>

        <div
          ref={scrollContainer}
          className="flex items-center justify-start space-x-5 mt-5 py-5 w-full overflow-x-scroll transition-all duration[1s] ease-in"
        >
          <div className="max-w-[400px] ml-3 md:w-[400px] min-w-[280px] xs:min-w-[90vw] md:min-h-[440px] sm:min-h-[420px] min-h-[350px] flex flex-col justify-between shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] rounded-3xl md:px-8 px-4 md:py-10 py-5 sm:min-w-[50%] sm:px-6 sm:py-10 lg:min-w-[400px]">
            <div>
              <div className="flex items-center space-x-3 mb-5">
                <div className="w-[78px] h-[78px] rounded-full border-[2px] border-black p-1">
                  /* eslint-enable @next/next/no-img-element */
                  <img
                    src="/images/landing/testimonials/Ellipse 1.png"
                    alt="Image of a client"
                  />
                  /* eslint-enable @next/next/no-img-element */
                </div>
                <p className="font-[700] text-[19px]">Weni Chonson</p>
              </div>
              <p className="text-textBody sm:text-[19px]">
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

          <div className="max-w-[400px] ml-3 md:w-[400px] min-w-[280px] xs:min-w-[90vw] md:min-h-[440px] min-h-[350px] flex flex-col justify-between shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] rounded-3xl md:px-8 px-4 md:py-10 py-5 sm:px-6 sm:py-10 sm:min-h-[420px] sm:min-w-[50%] lg:min-w-[400px]">
            <div>
              <div className="flex items-center space-x-3 mb-5">
                <div className="w-[78px] h-[78px] rounded-full border-[2px] border-black p-1">
                  /* eslint-enable @next/next/no-img-element */
                  <img
                    src="/images/landing/testimonials/Ellipse 2.png"
                    alt="Image of a client"
                  />
                  /* eslint-enable @next/next/no-img-element */
                </div>
                <p className="font-[700] text-[19px]">Miekie Alli</p>
              </div>
              <p className="text-textBody md:text-[19px]">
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

          <div className="max-w-[400px] ml-3 md:w-[400px] min-w-[280px] xs:min-w-[90vw] md:min-h-[440px] min-h-[350px] flex flex-col justify-between shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] rounded-3xl md:px-8 px-4 md:py-10 py-5 sm:px-6 sm:py-10 sm:min-h-[420px] sm:min-w-[50%] lg:min-w-[400px]">
            <div>
              <div className="flex items-center space-x-3 mb-5">
                <div className="w-[78px] h-[78px] rounded-full border-[2px] border-black p-1">
                  /* eslint-enable @next/next/no-img-element */
                  <img
                    src="/images/landing/testimonials/Ellipse 3.png"
                    alt="Image of a client"
                  />
                  /* eslint-enable @next/next/no-img-element */
                </div>
                <p className="font-[700] text-[19px]">Alena Jonson</p>
              </div>
              <p className="text-textBody md:text-[19px]">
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
        <div className="flex justify-center items-center space-x-5 mt-10 lg:hidden">
          <ArrowLeft onclick={handelScrollLeft} />
          <ArrowRight onclick={handleScrollRight} />
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
