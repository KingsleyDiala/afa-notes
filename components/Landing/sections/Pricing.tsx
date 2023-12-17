"use client";
import React, { useRef } from "react";
import Image from "next/image";

// Components
import { Divider } from "@mantine/core";
import { BasicButton, ArrowLeft, ArrowRight } from "../buttons";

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
      <div className="max-w-[1440px] md:w-[90%] w-full sm:w-[95%] flex flex-col items-center justify-center space-y-10">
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
          <div className="w-full md:py-[20px] py-[10px] sm:py-4 px-1 bg-black-light text-center rounded-lg sm:mt-5 sm:w-[90%]">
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
          <div className="md:w-[288px] xs:min-w-[95vw] xs:py-[30px] ml-2 md:ml-0 min-w-[280px] border-primary rounded-md sm:hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] sm:min-w-[50%] md:min-w-[335px]">
            <div className="flex space-x-2 items-center mb-2">
              <svg
                width="22"
                height="26"
                viewBox="0 0 22 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
              >
                <rect width="22" height="26" fill="url(#pattern0)" />
                <defs>
                  <pattern
                    id="pattern0"
                    patternContentUnits="objectBoundingBox"
                    width="1"
                    height="1"
                  >
                    <use
                      xlinkHref="#image0_331_1012"
                      transform="scale(0.0147059 0.0125)"
                    />
                  </pattern>
                  <image
                    id="image0_331_1012"
                    width="68"
                    height="80"
                    xlinkHref="data:image/png;base64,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"
                  />
                </defs>
              </svg>
              <h5 className="text-h5 font-[700]">AFA Free</h5>
            </div>
            <p className="text-[14px]">
              Got a tiny-but-mighty team? Or a start-up looking to streamline
              your progress? Our free platform was made just for you.
            </p>
            <h2 className="text-h3 font-[700]">Free</h2>
            <Divider size={"xs"} />
            <p className="text-[14px] mt-2">Unlimited blocks for individuals</p>
            <p className="text-[14px] mb-7">Limited block trial for teams</p>
            <BasicButton
              link="/dashboard/billings"
              label="Get Started"
              outlined
              styles={"w-full py-[10px]"}
            />
            <p className="font-[700] text-[14px] mt-7">Features included:</p>
            <div className="flex flex-col mt-2 space-y-2">
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Invite up to 5 guests</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">No Priority Support</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Single sign-on (SSO)</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Limited notes history</p>
              </div>
            </div>
          </div>

          <div className="rounded-md w-[288px] min-w-[280px] xs:min-w-[95vw] xs:py-[30px] border-primary hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] sm:min-w-[50%] md:min-w-[335px]">
            <div className="flex space-x-2 items-center mb-2">
              <svg
                width="30"
                height="28"
                viewBox="0 0 30 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
              >
                <rect width="30" height="28" fill="url(#pattern0)" />
                <defs>
                  <pattern
                    id="pattern0"
                    patternContentUnits="objectBoundingBox"
                    width="1"
                    height="1"
                  >
                    <use
                      xlinkHref="#image0_331_1087"
                      transform="scale(0.0116279 0.0125)"
                    />
                  </pattern>
                  <image
                    id="image0_331_1087"
                    width="86"
                    height="80"
                    xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFYAAABQCAQAAAApBkphAAAKgklEQVR42tWbCXBV1RmAvwSQJSB72MLOoKhhFRDBJUEKaQXEdiz7NuBAC2JlFGpBAUEQnYIOFXRYbevCJhTCVkWhLGGxoFDKJlvCFiCBhJCEJO913nk3J+fce9+9Nw8yk54z4zxu7jn3u//5z7+dK5SmVosmlOP/oEUyBj8+dvNQ6Yftjd/oG0o7aj2SJewxGpVm1AhekaiBPr00w9bkkAbro2zphe2noQZgE0qvXI+ZYP18Ulphf2VBDci2QclvFChLVLHGVGSVDayfGSUJ2oQJLCSZO1xkM9+zmNcZygDaEU9nHqEBUVSkomVcCy7Zwl4uKdBqzOI0BTaPLCCbNLJI5xoXOMdOHjWtxUzbcQFFaFgSSz+MH8kWD7jNFvZxmnNc5Ra3ySGPfHz4FIiTxGjjqzCSLSRxknz85HCVG1znAtMof79Bn2UXaQIilyV0IIoqRBNNHWLoSA8GM57ZzGY9mQZyAYMs81TgQWLFPCd4gvp0Ivr+WtoyNGSdIdGAvF6jeogXSuBrziqLvdRWZo3Iws+PJePLx3HOeHgOf6UtkbYACawjVVMDH6tsYZ8hDz+77j9qBfaIqQP9Im/Ri9Z0oCkNqEkMtWlFc6IZxn7SbbbOAts5XxWvtPz+w5blZ/noO2RwnXTSSeMiKVwmRfw3YMT8tn0nD9ooyyL85JdECNNL7Nxw+3mb8Loex/FzlcfuP+wUoXsp7OcgP3GaZK5xnZtkkkkOueSFsJ3BnkVPy4xx4vUP2mr+Pbb5wgRNphrVqCFMVT0eogMtaEsCPYhjMMkhgfN53zRfZeFyC5h7b1jV6ccoJjCUdjwgr34oHjnM0eN34VRI2e6gqkmuAf2+Qtt7k2AKBWKX+rjOT4wxgpSP8ZPHYBeH8U1I2FQ6anJdLZ6xLXwlmM4Zy0Pusob2wCbx+xcuM3weEjafmZrRyhau+tfhgTbmE2lHzeHFOZ7jgHCvD2vq0p/hVNNmGemwyf5NtHFXW5HS+NhOpfBgP9J8jtX0XBWwbZVY/2shnUMabk+HWXIYIu6JYoG46xxdwkONJyeEVH3yV8AZPC5HDJAj3lLmaR/SLfg5Tk3hCf8kRmYxLTzUSiGC4aA8MuXv20J7zYnJHM3Qnw4xzw2eB8oxXgQv+Xwabjg43EEBfIrMbyne5g9S5ss1e7Dddpbt9AYeZCoZYs49QsphyfWcR6d5U0npXpGwn2uzjbZ53TVCrxuwSGh5ATvoHK7BSnB0lKruplJfjhorYddrsz1p0f6/CHdQkzXGv7MZGb4bGCfTtd/zLN1ZZbPZfMKPp1JXjuojYTcofi6w1AdMdnoxkdSXqAHJ7uPF8LKCCJKMSUYYV2rbqEUQ7IK0lNBXwu7RHGkEH1iUJ9G0gX2cZ4rJ/XpqVck1pijanWdDKMMpast7hkjYrSaXGcsVD/qfyWp6UaZ4sIPk8F5SsjdDPOBnBXaUhD2iKEfQs23ytF0LuMgSXlL2gafQr9BLJVCXrnznYtYLTVeRG61hmvMJB7ttNYxb6eYVNlW+Z54o6jpNfZAqctxkKdkDlpQlgvkh4oxQEZknb9ZfWRR3A5akpN6zJOxpm6p1Q4f1set57qiNRBbkvX+nRElFkj1uq3VPh9R8+wCyulu16h2XKS6xmgVKhVp1rEVF9iPKtitq5RkkXKu3fsNNrrGG0fKFyFsv0Vzc11lul4WiwBlsE+R9F4z7rMn7H11xffyDf4oc16VtltpqH4MWybGwYrBaU4MiTa4UMup4TTmRsYK+SlvKsELEti4RrFsd4AvDTZSXkl2rOI6nRajnF7Wqmg7HcnG2QeNNARq0HJ+JGo9jW+9BjwZTlxrMlFfWUUGOf4BOxNGTAa55WRcSpZcMruQmmkuFKsdKtzJye4/1lSRNLt/bbiX3VoV+bOSIEcBPprJWQ0sU+8OhvRFWEeiyEsgUv7URuBtMkUQZ/o6fZKeBa8OCTb4n2LJsEZvUXBrZ7SbZa2HBfnNPZfQ63MDPGkvUt9XZdEWYwuvFxBMnCpDOPVELs4vbaol6zVcWea9xs7Oqsd5tIES6Wohvbaqs3lsU+8XqmD3dVjdrcM32qGyaC+xmzxWUcjSnlWkr1RM18Y2Wg9ETbhtsmYLwoVLrcobdqhmd0K0yM0jBz0zFPQeO+ALmcq/p3tqivpbiJUkM9maGTh11gV2p6WxFWjOQp2xmf84ojKRpJ92NuYuffabVqcN/ReDv2NTo9TrLWeYYLgbvXqQsbGXe5Bo+ci1l4kglkz2kuJHGwo8dNK1OlNh2Z51hk8IwXfO07wWyZeA80OQdi7LjbF6wnHpVMcHuFdmdY+voWDW07+8o4z8LeXAUp63IOHm9vsh6D5vCnrrCoZ9y2wZfagUML32CbSDkY7wD7GDFGgRh9fgiWBQ56Qbb0iU9tPYxWvZWuDJXiNfmfVGDfUOBvSpOahuaTNdxd50N4p4sFuwELVqaTTrZnGW05YBeza1GKQueLLBiTGpwUWTVHlpzFpJmo70FSiqdwxnhnn1MsrxsL2ItrvxbbZ6JigwPC9jaJthLXmGDudhEtnGGK6RxWwbeQ1nAdnbyKWNpynkBO8RT7exdLcUeoIQs+/BzxlS/qSvmPlk8z12BGGJ53XjICWPPljV80BkBO8oT7DZNDYpOzqLFBkuhqQk2WdjjMNpQQyXOmyLXIGy8J9hEDba/4hQybWBriXT0cDiwhbXBo6b6VRC2gydY9cuibFnuC2CdFrDRNpI9Hg5sYfH9oOl866zYLG08wf5Ny2KLjkxiRGB61XQ+XugqwmgrjYf8YCrnBGFbe4JdocF2Udxttti6bWysQRL1aUgDGhJNBcp7q4uvkhWCchbYfPp6gv1SKxl3VWBvi6Ap1hR1BXQ2nRvkcJMsUthCIqtYxsvOoX4kG4yH7NXUoKrQqzxPJ4IRbFRg05VzmRhRqkulpXZ/dMg6u4+pzkHzf4wbvzIl0WkC9nFPsGs1yXYzqcEtnrTZYD5b2EnOki0M+45SS7neWiQkubTyBLtE09muiunKE7BPKcUPaCYkawebRjvnImi+1NmKismZJ14ih06eYL9QHnhHMV1NBVIGT0vRdKK3SCLtegbxWlJkaQ/IiGChceUxVohkJLikCcW2Bpk8I//SzCgfdZdp0SQ5d9CBFEUU/7LEHJZWUw5YKh67UDsZyKKJJ9h1IWCbGue/QZ1tYfrqwydBd/EbL4artszMlvE75TQrV0yV5ekbTD02yFA2WLyhGD2FTDNtlj6XbXT2ejYWrX1dUPgrkSniK4JMUyQaCnar8vjbxMm/dDdk3YelNjs/g2W2mXLI1t2yK5PEbu4rdOu6p+O1CO3ILoseJp29yy2LPHcwOpxPqH1aMXmykeP3FNbgJnN52+hzmMNc5vA2C5hlXJvPW/yZmVr2kck8pom/TuVNfrA5Y3yP2OIeiha2ibzDDKbTn25KxbASF+7h0z5775TBZl42hUv3qY3gGKncIpM73CHX6IFvkAO9QByi6D00ZirLGVGy/3tKBBWpRh2aUIcoHqE1dWnHozxMSzryS16iF8/zAgMZzm/pwxCGMZYZvM8CPuAjJvMuHzPZkxdU2v8Ag7So8mpdbsgAAAAASUVORK5CYII="
                  />
                </defs>
              </svg>

              <h5 className="text-h5 font-[700]">AFA Plus</h5>
            </div>
            <p className="text-[14px] mb-3">
              This plan was made for mid-sized teams and growing start-ups ready
              to scale their efforts with ease.
            </p>
            <h2 className="text-h3 font-[700]">$ 4.75</h2>
            <Divider size={"xs"} />
            <p className="text-[14px] mt-2">Per user / month</p>
            <p className="text-[14px] mb-3">billed annually</p>
            <p className="text-[14px] mb-7">
              <strong>$4.75</strong> billed monthly
            </p>
            <BasicButton
              link="/dashboard/billings"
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
                <p className="text-[14px]">
                  Priority customer support via email
                </p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Unlimited notes history</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Single sign-on (SSO)</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">99.99% guaranteed uptime</p>
              </div>
            </div>
          </div>

          <div className="rounded-md w-[288px] min-w-[280px] xs:min-w-[95vw] xs:py-[30px] min-h-[600px] border-accent-light bg-accent-light hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] sm:min-w-[50%] md:min-w-[335px]">
            <div className="flex space-x-2 items-center mb-2">
              <svg
                width="25"
                height="28"
                viewBox="0 0 25 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
              >
                <rect width="25" height="28" fill="url(#pattern0)" />
                <defs>
                  <pattern
                    id="pattern0"
                    patternContentUnits="objectBoundingBox"
                    width="1"
                    height="1"
                  >
                    <use
                      xlinkHref="#image0_331_1108"
                      transform="scale(0.0138889 0.0125)"
                    />
                  </pattern>
                  <image
                    id="image0_331_1108"
                    width="72"
                    height="80"
                    xlinkHref="data:image/png;base64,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"
                  />
                </defs>
              </svg>

              <h5 className="text-h5 font-[700]">AFA Business</h5>
            </div>
            <p className="text-[14px] mb-3">
              Working with a large team across multiple departments? Our
              business plan is the missing link you've been searching for.
            </p>
            <h2 className="text-h3 font-[700]">$ 7.25</h2>
            <Divider size={"xs"} />
            <p className="text-[14px] mt-2">Per user / month</p>
            <p className="text-[14px] mb-3">billed annually</p>
            <p className="text-[14px] mb-7">
              <strong>$7.25</strong> billed monthly
            </p>
            <BasicButton
              link="/dashboard/billings"
              label="Get Started"
              styles={"w-full py-[10px]"}
            />
            <p className="font-[700] text-[14px] mt-7">Features included:</p>
            <div className="flex flex-col mt-2 space-y-2">
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">
                  All the goodness of AFA Plus, and:
                </p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Invite up to 1000 users</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">24/7 customer support</p>
              </div>
            </div>
          </div>

          <div className="rounded-md w-[288px] min-w-[280px] xs:min-w-[95vw] xs:py-[30px] min-h-[550px] border-primary hover:border-[#EA4E43] border-[2px] transition-all duration-100 ease-in h-fit flex flex-col p-5 shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] sm:min-w-[50%] md:min-w-[335px]">
            <div className="flex space-x-2 items-center mb-2">
              <svg
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
              >
                <rect width="25" height="24" fill="url(#pattern0)" />
                <defs>
                  <pattern
                    id="pattern0"
                    patternContentUnits="objectBoundingBox"
                    width="1"
                    height="1"
                  >
                    <use
                      xlinkHref="#image0_331_1144"
                      transform="scale(0.0119048 0.0125)"
                    />
                  </pattern>
                  <image
                    id="image0_331_1144"
                    width="84"
                    height="80"
                    xlinkHref="data:image/png;base64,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"
                  />
                </defs>
              </svg>

              <h5 className="text-h5 font-[700]">AFA Enterprise</h5>
            </div>
            <p className="text-[14px] mb-3">
              Need something a bit more specific? Our enterprise package offers
              custom-tailored solutions for all your organization&apos;s
              communication needs.
            </p>
            <PiChatsLight size={52} color="#EA4E43" />
            <Divider size={"xs"} />
            {/*<p className="text-[14px] mt-2">Unlimited blocks for individuals</p>*/}
            {/*<p className="text-[14px] mb-7">Limited block trial for teams</p>*/}
            <p className="text-[14px] mt-3 mb-7">
              Contact Sales for a price estimate
            </p>
            <BasicButton
              link="/contact"
              label="Talk to sales"
              outlined
              styles={"w-full py-[10px]"}
            />
            <p className="font-[700] text-[14px] mt-7">Features included:</p>
            <div className="flex flex-col mt-2 space-y-2">
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">
                  All the greatness of AFA Business+, and:
                </p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">Invite more than 1000+ users</p>
              </div>
              <div className="flex space-x-2 items-center">
                <AiFillCheckCircle size={20} color="#EA4E43" />
                <p className="text-[14px]">
                  Support for data loss prevention (DLP)
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center space-x-5">
          <ArrowLeft onclick={handleScrollLeft} />
          <ArrowRight onclick={handleScrollRight} />
        </div>
      </div>
    </section>
  );
};

export default Pricing;
