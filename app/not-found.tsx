'use client'
// Component
import Link from "next/link";
import Image from "next/image";
import logo from '@/public/images/afa-note-logo.png';
import { BasicButton } from "@/components/Landing/ buttons";

// Icons
import { VscError } from "react-icons/vsc";

export default function NothingFound() {

  return (
    <section className="bg-accent w-full min-h-[100vh] flex items-center justify-center">
      <div className="w-full h-full min-h-[100vh] bg-primary rounded-tr-[400px] relative flex flex-col justify-center items-center pb-[40px] xs:rounded-tr-[350px] sm:rounded-tr-[400px] md:rounded-tr-[500px] lg:rounded-tr-[600px] lg:pb-0">
        <div className="flex flex-col w-[90%] h-fit justify-center items-center">
          <div className="w-[120px] flex items-center justify-center h-[120px] bg-primary border-accent rounded-full border-[10px] absolute top-[50px] right-[20px] sm:right-[50px] md:right-[80px] md:top-[60px] md:w-[150px] md:h-[150px] md:border-[12px]">
            <VscError size={65} />
          </div>
          <div className="w-[60px] h-[60px] top-2 left-2 md:left-5 md:top-5 lg:left-8 lg:top-8 absolute cursor-pointer">
            <Link href={"/"}>
              <Image width={100} height={100} src={logo} alt="Logo" />
            </Link>
          </div>
            <div className=" pt-20 xs:pt-0 h-fit xs:mt-[10px] sm:w-[80%] sm:mt-[70px] md:w-[62%] max-w-[900px] flex flex-col gap-y-5 items-center justify-center text-center">
              <h1 className="text-[64px] font-[800] leading-[1.1] sm:text-[96px] lg:text-[128px]">
                404
              </h1>
              <p className="text-[24px]">Page not found</p>
              <p className="text-[14px] sm:text-[17px] lg:text-[20px] text-textBody mb-5 lg:mb-10">
                Page you are trying to open does not exist. You may have
                mistyped the address, or the page has been moved to another URL.
                If you think this is an error contact support.
              </p>
              <BasicButton label="Back to Homepage" link="/" />
            </div>
        </div>
      </div>
    </section>
  );
}
