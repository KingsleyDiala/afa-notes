'use client'
import React, { useRef } from "react";
import Image from "next/image";

// Components
import { Divider } from "@mantine/core";
import { BasicButton, ArrowLeft, ArrowRight } from "../ buttons";

// Icons
import { AiFillCheckCircle } from "react-icons/ai";
import { PiChatsLight } from "react-icons/pi";

const Pricing = ({ scroll }: any) => {
  const scrollContainer = useRef<HTMLDivElement>(null);

  const handleScrollLeft = () => {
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
          id="pricing"
          ref={scroll.targetRef}
          className="py-[50px] flex items-center justify-center"
      >
        <div
            className="max-w-[1440px] md:w-[90%] w-full sm:w-[95%] flex flex-col items-center justify-center space-y-10">
          <div className="w-[95%] flex flex-col justify-center items-center text-center  sm:w-full">
            <h2 className="md:text-[40px] text-[22px] xs:text-[26px] text-black font-[700] mb-2 sm:text-[36px]">
              Pick Your Plan &amp; Start Sharing
            </h2>
            <Divider
                size={"7px"}
                color="#EA4E43"
                className="rounded-full md:w-[30%] w-[70%]"
            />
            <p className="md:text-[19px] text-[16px] text-textBody md:w-[60%] text-center md:my-[40px] my-[20px] sm:text-[22px] sm:w-[90%] sm:mt-[30px]">
              We believe in providing a solution for everyone. Thats why weve
              designed our pricing structure to accommodate a variety of needs and
              budgets.
            </p>
            <div
                className="w-full md:py-[20px] py-[10px] sm:py-4 px-1 bg-black-light text-center rounded-lg sm:mt-5 sm:w-[90%]">
              <p className="text-primary">
                Choose a plan that fits your needs best and start your journey
                today!
              </p>
            </div>
          </div>

          <div
              ref={scrollContainer}
              className="flex justify-start items-center w-full space-x-5 py-5 mx-3 overflow-x-scroll md:px-4 px-3 sm:px-0"
          >
            <div
                className="md:w-[288px] xs:min-w-[95vw] xs:py-[30px] ml-2 md:ml-0 min-w-[280px] border-primary rounded-md sm:hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] sm:min-w-[50%] md:min-w-[335px]">
              <div className="flex space-x-2 items-center mb-2">
                <Image
                    width={22}
                    height={26}
                    src="/images/icons/Pricing/image.png"
                    alt="icon"
                    className="w-[22px] h-[26px]"
                />
                <h5 className="text-h5 font-[700]">AFA Free</h5>
              </div>
              <p className="text-[14px]">
                Got a tiny-but-mighty team? Or a start-up looking to streamline
                your progress? Our free platform was made just for you.
              </p>
              <h2 className="text-h3 font-[700]">Free</h2>
              <Divider size={"xs"}/>
              <p className="text-[14px] mt-2">Unlimited blocks for individuals</p>
              <p className="text-[14px] mb-7">Limited block trial for teams</p>
              <BasicButton
                  link="/signup"
                  label="Get Started"
                  outlined
                  styles={"w-full py-[10px]"}
              />
              <p className="font-[700] text-[14px] mt-7">Features included:</p>
              <div className="flex flex-col mt-2 space-y-2">
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">Invite up to 3 guests</p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">No Priority Support</p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">Single sign-on (SSO)</p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">Limited notes history</p>
                </div>
              </div>
            </div>

            <div
                className="rounded-md w-[288px] min-w-[280px] xs:min-w-[95vw] xs:py-[30px] border-primary hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] sm:min-w-[50%] md:min-w-[335px]">
              <div className="flex space-x-2 items-center mb-2">
                <Image
                    width={22}
                    height={26}
                    src="/images/icons/Pricing/image2.png"
                    alt="icon"
                    className="w-[22px] h-[26px]"
                />

                <h5 className="text-h5 font-[700]">AFA Plus</h5>
              </div>
              <p className="text-[14px] mb-3">
                This plan was made for mid-sized teams and growing start-ups ready
                to scale their efforts with ease.
              </p>
              <h2 className="text-h3 font-[700]">$ 4.75</h2>
              <Divider size={"xs"}/>
              <p className="text-[14px] mt-2">Per user / month</p>
              <p className="text-[14px] mb-3">billed annually</p>
              <p className="text-[14px] mb-7">
                <strong>$2.75</strong> billed monthly
              </p>
              <BasicButton
                  link="/signup"
                  label="Get Started"
                  outlined
                  styles={"w-full py-[10px]"}
              />
              <p className="font-[700] text-[14px] mt-7">Features included:</p>
              <div className="flex flex-col mt-2 space-y-2">
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">Invite up to 250 users</p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">
                    Priority customer support via email
                  </p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">Unlimited notes history</p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">Single sign-on (SSO)</p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">99.99% guaranteed uptime</p>
                </div>
              </div>
            </div>

            <div
                className="rounded-md w-[288px] min-w-[280px] xs:min-w-[95vw] xs:py-[30px] min-h-[600px] border-accent-light bg-accent-light hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] sm:min-w-[50%] md:min-w-[335px]">
              <div className="flex space-x-2 items-center mb-2">
                <Image
                    width={22}
                    height={26}
                    src="/images/icons/Pricing/image3.png"
                    alt="icon"
                    className="w-[22px] h-[26px]"
                />

                <h5 className="text-h5 font-[700]">AFA Business</h5>
              </div>
              <p className="text-[14px] mb-3">
                Working with a large team across multiple departments? Our
                business plan is the missing link you've been searching for.
              </p>
              <h2 className="text-h3 font-[700]">$ 7.25</h2>
              <Divider size={"xs"}/>
              <p className="text-[14px] mt-2">Per user / month</p>
              <p className="text-[14px] mb-3">billed annually</p>
              <p className="text-[14px] mb-7">
                <strong>$4.75</strong> billed monthly
              </p>
              <BasicButton
                  link="/signup"
                  label="Get Started"
                  styles={"w-full py-[10px]"}
              />
              <p className="font-[700] text-[14px] mt-7">Features included:</p>
              <div className="flex flex-col mt-2 space-y-2">
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">All the goodness of AFA Plus, and:</p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">Invite up to 1000 users</p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">24/7 customer support</p>
                </div>
              </div>
            </div>

            <div
                className="rounded-md w-[288px] min-w-[280px] xs:min-w-[95vw] xs:py-[30px] min-h-[550px] border-primary hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] sm:min-w-[50%] md:min-w-[335px]">
              <div className="flex space-x-2 items-center mb-2">
                <Image
                    width={22}
                    height={26}
                    src="/images/icons/Pricing/image4.png"
                    alt="icon"
                    className="w-[22px] h-[26px]"
                />

                <h5 className="text-h5 font-[700]">AFA Enterprise</h5>
              </div>
              <p className="text-[14px] mb-3">
                Need something a bit more specific? Our enterprise package offers
                custom-tailored solutions for all your organization&apos;s
                communication needs.
              </p>
              <PiChatsLight size={52} color="#EA4E43"/>
              <Divider size={"xs"}/>
              {/*<p className="text-[14px] mt-2">Unlimited blocks for individuals</p>*/}
              {/*<p className="text-[14px] mb-7">Limited block trial for teams</p>*/}
              <p className="text-[14px] mt-3 mb-7">Contact Sales for a price estimate</p>
              <BasicButton
                  link="/signup"
                  label="Talk to sales"
                  outlined
                  styles={"w-full py-[10px]"}
              />
              <p className="font-[700] text-[14px] mt-7">Features included:</p>
              <div className="flex flex-col mt-2 space-y-2">
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">All the greatness of AFA Business+, and:</p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">Invite more than 1000+ users</p>
                </div>
                <div className="flex space-x-2 items-center">
                  <AiFillCheckCircle size={20} color="#EA4E43"/>
                  <p className="text-[14px]">Support for data loss prevention (DLP)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-5">
            <ArrowLeft onclick={handleScrollLeft}/>
            <ArrowRight onclick={handleScrollRight}/>
          </div>
        </div>
      </section>
  );
};

export default Pricing;
