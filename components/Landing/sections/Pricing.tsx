import React from 'react';

// Components
import { Divider } from '@mantine/core';
import { BasicButton } from '../ buttons';

// Icons
import { AiFillCheckCircle } from 'react-icons/ai';
import { PiChatsLight } from "react-icons/pi";

const Pricing = () => {
  return (
    <section className="py-[50px] flex items-center justify-center">
      <div className="max-w-[1440px] w-[90%] flex flex-col items-center justify-center space-y-20">
        <div className="flex flex-col justify-center items-center  w-full">
          <h2 className="text-[40px] text-black font-[700]">
            Pick Your Plan & Start Sharing
          </h2>
          <Divider
            size={"7px"}
            color="#EA4E43"
            className="rounded-full w-[30%]"
          />
          <p className="text-[19px] w-[60%] text-center my-[40px]">
            We believe in providing a solution for everyone. That's why we've
            designed our pricing structure to accommodate a variety of needs and
            budgets.
          </p>
          <div className="w-full py-[20px] bg-black-light text-center rounded-lg">
            <p className="text-primary">
              Choose a plan that fits your needs best and start your journey
              today!
            </p>
          </div>
        </div>

        <div className="flex justify-center w-full space-x-5">
          <div className="w-[288px] border-primary hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)]">
            <div className="flex space-x-2 items-center mb-2">
              <img
                src="/images/icons/Pricing/image.png"
                alt="icon"
                className="w-[22px] h-[26px]"
              />
              <h5 className="text-h5 font-[700]">AFA Free</h5>
            </div>
            <p className="text-[14px] mb-3">
              Got a tiny-but-mighty team? Or a start-up looking to streamline
              your progress? Our free platform was made just for you.
            </p>
            <h2 className="text-h3 font-[700]">Free</h2>
            <Divider size={"xs"} />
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
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Invite 10 guest</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">No priority support</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">No data storage</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Send up to 1,000 notes per month</p>
              </div>
            </div>
          </div>

          <div className="w-[288px] border-primary hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)]">
            <div className="flex space-x-2 items-center mb-2">
              <img
                src="/images/icons/Pricing/image.png"
                alt="icon"
                className="w-[22px] h-[26px]"
              />
              <h5 className="text-h5 font-[700]">AFA Plus</h5>
            </div>
            <p className="text-[14px] mb-3">
              This plan was made for mid-sized teams and growing start-ups ready
              to scale their efforts with ease.
            </p>
            <h2 className="text-h3 font-[700]">$ 1</h2>
            <Divider size={"xs"} />
            <p className="text-[14px] mt-2">Per user / month</p>
            <p className="text-[14px] mb-3">billed annually</p>
            <p className="text-[14px] mb-7">
              <strong>$1</strong> billed monthly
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
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Invite up to 250 users</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Send up to 15,000 notes per month</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">
                  Priority customer support via email
                </p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">1 GB data storage per user</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Single sign-on (SSO)</p>
              </div>
            </div>
          </div>

          <div className="w-[288px] border-accent-light bg-accent-light hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)]">
            <div className="flex space-x-2 items-center mb-2">
              <img
                src="/images/icons/Pricing/image.png"
                alt="icon"
                className="w-[22px] h-[26px]"
              />
              <h5 className="text-h5 font-[700]">AFA Business</h5>
            </div>
            <p className="text-[14px] mb-3">
              Working with a large team across multiple departments? Our
              business plan is the missing link you've been searching for.
            </p>
            <h2 className="text-h3 font-[700]">$ 2</h2>
            <Divider size={"xs"} />
            <p className="text-[14px] mt-2">Per user / month</p>
            <p className="text-[14px] mb-3">billed annually</p>
            <p className="text-[14px] mb-7">
              <strong>$2</strong> billed monthly
            </p>
            <BasicButton
              link="/signup"
              label="Get Started"
              styles={"w-full py-[10px]"}
            />
            <p className="font-[700] text-[14px] mt-7">Features included:</p>
            <div className="flex flex-col mt-2 space-y-2">
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Invite unlimited users</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Send unlimited notes each month</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">24/7 customer support</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">3 GB data storage per user</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Single sign-on (SSO)</p>
              </div>
            </div>
          </div>

          <div className="w-[288px] border-primary hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)]">
            <div className="flex space-x-2 items-center mb-2">
              <img
                src="/images/icons/Pricing/image.png"
                alt="icon"
                className="w-[22px] h-[26px]"
              />
              <h5 className="text-h5 font-[700]">AFA Enterprise</h5>
            </div>
            <p className="text-[14px] mb-3">
              Need something a bit more specific? Our enterprise package offers
              custom-tailored solutions for all your organization’s
              communication needs.
            </p>
            <PiChatsLight size={52} color="#EA4E43" />
            <Divider size={"xs"} />
            <p className="text-[14px] mt-2">Unlimited blocks for individuals</p>
            <p className="text-[14px] mb-7">Limited block trial for teams</p>
            <BasicButton
              link="/signup"
              label="Talk to sales"
              outlined
              styles={"w-full py-[10px]"}
            />
            <p className="font-[700] text-[14px] mt-7">Features included:</p>
            <div className="flex flex-col mt-2 space-y-2">
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Invite 10 guest</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">No priority support</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">No data storage</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Send up to 1,000 notes per month</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
