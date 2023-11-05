import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Assets
import logo from '../../../public/images/Afanotes logo.png'
import {AiFillYoutube, AiOutlineInstagram, AiOutlineTwitter,} from "react-icons/ai";
import {BiLogoFacebookCircle, BiLogoLinkedin} from "react-icons/bi";

const Footer = () => {
  return (
      <section className="flex justify-center items-center h-[260px] w-full bg-accent-light p-8">
        <div className="flex flex-col space-y-6 justify-center items-center">
          <Image width={"80"} height={100} src={logo} alt="AFAnotes Logo"/>
          <div className="flex space-x-4 text-accent">
            {/*<Link href={"#"}>*/}
            {/*  <AiOutlineInstagram className='hover:text-black-light transition-all duration-100 ease-in'*/}
            {/*                      size={25}/>*/}
            {/*</Link>*/}
            <Link href={"https://www.facebook.com/people/Afanotes/61553021155677/"}>
              <BiLogoFacebookCircle className='hover:text-black-light transition-all duration-100 ease-in'
                                    size={25}/>
            </Link>
            <Link href={"https://linkedin.com/company/afanotes/"}>
              <BiLogoLinkedin className='hover:text-black-light transition-all duration-100 ease-in'
                              size={25}/>
            </Link>
            <Link href={"https://twitter.com/afanotes"}>
              <AiOutlineTwitter className='hover:text-black-light transition-all duration-100 ease-in'
                                size={25}/>
            </Link>
            {/*<Link href={"#"}>*/}
            {/*  <AiFillYoutube className='hover:text-black-light transition-all duration-100 ease-in'*/}
            {/*                 size={25}/>*/}
            {/*</Link>*/}
          </div>
          <div className="mb-4">
            <a href="/privacy-policy" className="text-textBody hover:underline hover:text-accent transition-all duration-100 ease-in">
              Privacy Policy
            </a>
          </div>
          <div>
            <p className="text-textBody">© 2023 AFAnotes</p>
          </div>
        </div>
      </section>
  );
}

export default Footer;
