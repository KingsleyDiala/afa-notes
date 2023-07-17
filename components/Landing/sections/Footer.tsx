import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Assets
import logo from '../../../public/images/Afanotes logo.png'
import {
  AiOutlineInstagram,
  AiOutlineTwitter,
  AiFillYoutube,
} from "react-icons/ai"; 
import { BiLogoLinkedin, BiLogoFacebookCircle } from "react-icons/bi";

const Footer = () => {
  return (
    <section className="flex justify-center items-center h-[250px] w-full bg-accent-light ">
      <div className="flex flex-col space-y-6 justify-center items-center">
        <Image width={"80"} height={80} src={logo} alt="Logo" />
        <div className="flex space-x-4 text-accent">
          <Link href={"#"}>
            <AiOutlineInstagram className='hover:text-black-light transition-all duration-100 ease-in'  size={23} />
          </Link>
          <Link href={"#"}>
            <AiOutlineTwitter className='hover:text-black-light transition-all duration-100 ease-in' size={23} />
          </Link>
          <Link href={"#"}>
            <BiLogoLinkedin className='hover:text-black-light transition-all duration-100 ease-in'  size={23} />
          </Link>
          <Link href={"#"}>
            <BiLogoFacebookCircle className='hover:text-black-light transition-all duration-100 ease-in'  size={23} />
          </Link>
          <Link href={"#"}>
            <AiFillYoutube className='hover:text-black-light transition-all duration-100 ease-in'  size={23} />
          </Link>
        </div>
        <div>
          <p className="text-textBody">© 2023 AFAnotes</p>
        </div>
      </div>
    </section>
  );
}

export default Footer;
