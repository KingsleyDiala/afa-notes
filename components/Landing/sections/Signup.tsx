'use client'
// Hooks
import React, { useState } from 'react';
import { useRedux } from '@/helpers/hooks';


// Components
import Image from "next/image";
import { Signup as SignupFrom } from '../forms';
import Link from 'next/link';
import { Transition } from '@mantine/core';

// Assets
import logo from '../../../public/images/afa-note-logo.png'
import { BiSolidEnvelope } from 'react-icons/bi';
import { SiGnuprivacyguard } from 'react-icons/si';
import { BsBuildingsFill } from 'react-icons/bs';
import { FaUserCircle } from 'react-icons/fa';

const Signup = () => {
  const { selector, dispatch } = useRedux()
  const progress: number = selector((state) => state.App.SignUpProgress.progress);

  return (
    <section className="bg-accent w-full min-h-[100vh] flex items-center justify-center">
      <div className="w-full h-full min-h-[100vh] bg-primary rounded-tr-[400px] relative flex flex-col justify-between items-center gap-y-[30px]  xs:rounded-tr-[350px] sm:rounded-tr-[400px] md:rounded-tr-[500px] lg:rounded-tr-[600px] lg:pb-0">
        <div className="flex flex-col w-[90%] h-full">
          <div className="w-[120px] h-[120px] bg-primary border-accent rounded-full border-[10px] absolute top-[50px] right-[20px] flex justify-center items-center sm:right-[50px] md:right-[80px] md:top-[60px] md:w-[150px] md:h-[150px] md:border-[12px] lg:right-[100px] lg:h-[180px] lg:w-[180px] lg:border-[15px]">
            {
              <Transition
                timingFunction="ease"
                mounted={progress === 0}
                transition="fade"
                duration={1000}
                exitDuration={10}
              >
                {(styles) => (
                  <div style={styles}>
                    <SiGnuprivacyguard size={65} />
                  </div>
                )}
              </Transition>
            }
            {/* STEP ONE ICON */}
            {
              <Transition
                timingFunction="ease"
                mounted={progress === 1}
                transition="fade"
                duration={1000}
                exitDuration={10}
              >
                {(styles) => (
                  <div style={styles}>
                    <BiSolidEnvelope size={65} />
                  </div>
                )}
              </Transition>
            }
            {/* STEP TWO ICON */}
            {
              <Transition
                timingFunction="ease"
                mounted={progress === 2}
                transition="fade"
                duration={1000}
                exitDuration={10}
              >
                {(styles) => (
                  <div style={styles}>
                    <BsBuildingsFill size={65} />
                  </div>
                )}
              </Transition>
            }
            {/* STEP THREE ICON */}
            {
              <Transition
                timingFunction="ease"
                mounted={progress === 3}
                transition="fade"
                duration={1000}
                exitDuration={10}
              >
                {(styles) => (
                  <div style={styles}>
                    <FaUserCircle size={65} className="opacity-[0.9]" />
                  </div>
                )}
              </Transition>
            }
          </div>
          <div className="relative w-[60px] h-[60px] mt-[10px] lg:absolute cursor-pointer">
            <Link href={"/"}>
              <Image width={100} height={100} src={logo} alt="Logo" />
            </Link>
          </div>
          <div className="lg: flex flex-col justify-center lg:min-h-[100vh] w-full gap-y-7 lg:w-[80%] lg:ml-[5%]">
            <div className="mt-[100px] w-[90%] lg:mt-0 min-h-[100px]">
              {
                <Transition
                  timingFunction="ease"
                  mounted={progress === 0}
                  transition="fade"
                  duration={1000}
                  exitDuration={10}
                >
                  {(styles) => (
                    <div style={styles}>
                      <h1 className="text-[43px] font-[700] ">Sign Up</h1>
                      <p className="text-[24px]">Create a new account.</p>
                    </div>
                  )}
                </Transition>
              }
              {/* STEP ONE */}
              {
                <Transition
                  timingFunction="ease-in-out"
                  mounted={progress === 1}
                  transition={"fade"}
                  duration={1000}
                  exitDuration={100}
                >
                  {(styles) => (
                    <div style={styles}>
                      <h4 className="text-[23px] font-[700] mt-5 md:text-[37px] lg:text-[43px]">
                        Check your email for a code
                      </h4>
                      <p className="text-[16px] mt-3 md:text-[24px] lg:text-[26px] lg:w-[70%]">
                        We’ve sent a 6-digit code to testme@gmail.com. The code
                        expires shortly, so please enter it soon.
                      </p>
                    </div>
                  )}
                </Transition>
              }

              {/* STEP TWO */}
              {
                <Transition
                  timingFunction="ease-in-out"
                  mounted={progress === 2}
                  transition={"fade"}
                  duration={1000}
                  exitDuration={100}
                >
                  {(styles) => (
                    <div style={styles}>
                      <h4 className="text-[23px] font-[700] mt-5 md:text-[37px] lg:text-[43px]">
                        What’s the name of your company or team?
                      </h4>
                      <p className="text-[16px] mt-3 md:text-[24px] lg:text-[26px] lg:w-[70%]">
                        This will be the name of your AFAnote workspace - choose
                        something that your team will recognize.
                      </p>
                    </div>
                  )}
                </Transition>
              }
              {/* STEP THREE */}
              {
                <Transition
                  timingFunction="ease-in-out"
                  mounted={progress === 3}
                  transition={"fade"}
                  duration={1000}
                  exitDuration={100}
                >
                  {(styles) => (
                    <div style={styles}>
                      <h4 className="text-[23px] font-[700] mt-5 md:text-[37px] lg:text-[43px]">
                        Who else is on the Team?
                      </h4>
                      <p className="text-[16px] mt-3 md:text-[24px] lg:text-[26px] lg:w-[70%]">
                        Add teammates by email
                      </p>
                    </div>
                  )}
                </Transition>
              }
            </div>
            {/* SIGN UP FORM */}
            <div className=" mb-[20px] lg:mb-0 xs:mt-[50px] sm:w-[90%] sm:mt-[20px] md:w-[60%] max-w-[600px] sm:flex sm:items-center ">
              <SignupFrom />
            </div>
            {/* <button
              className="cursor-pointer px-5 py-4 bg-accent-light rounded-lg"
              onClick={() => setProgress(progress + 1)}
            >
              Increment
            </button>
            
            <button
              className="cursor-pointer px-5 py-4 bg-accent-light rounded-lg"
              onClick={() => setProgress(progress - 1)}
            >
              Decrement
            </button> */}
          </div>
        </div>
        <div
          className={`${
            progress > 0 ? "flex" : "hidden"
          } top-[5%] mb-5 items-center justify-center gap-x-2`}
        >
          <div className={`w-[91px] h-[8px] bg-accent rounded-full`}></div>
          <div
            className={`w-[91px] h-[8px] ${
              progress > 1 ? "bg-accent" : "bg-[rgba(0,0,0,.3)]"
            } rounded-full`}
          ></div>
          <div
            className={`w-[91px] h-[8px] ${
              progress > 2 ? "bg-accent" : "bg-[rgba(0,0,0,.3)]"
            } rounded-full`}
          ></div>
        </div>
      </div>
    </section>
  );
}

export default Signup;
