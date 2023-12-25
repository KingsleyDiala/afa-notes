// Component
import Image from 'next/image';
import Greeting from '../greeting';
import Link from 'next/link';
import {Message, Notification} from '../notifications';
import {Profile} from '../menus';

// Assets
import logo from '../../../public/images/afa-note-logo.png'

const Topbar = () => {

  return (
    <div className="hidden md:flex h-[100px] items-center justify-end bg-primary w-full ">
      <div className="absolute left-10">
        <Link href={"/"}>
          <Image src={logo} alt="AFAnotes logo" width={69} height={69} priority />
        </Link>
      </div>
      <div className="w-[calc(100vw-180px)] flex items-center justify-between px-7">
        <Greeting />
        <div className="flex items-center justify-center gap-x-10">
          <Message />
          <Notification />
          <Profile />
        </div>
      </div>
    </div>
  );
}

export default Topbar;