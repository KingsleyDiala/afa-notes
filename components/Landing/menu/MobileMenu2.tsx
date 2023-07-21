// Hooks
import { useState } from "react";
import { useClickOutside } from "@mantine/hooks";

// Icons
import { HiOutlineMenuAlt2 } from "react-icons/hi";

// Components
import Link from "next/link";


const Menu2 = () => {
  return (
    <nav className="w-[260px] h-fit bg-primary drop-shadow-2xl flex flex-col gap-y-5 px-[30px] py-[40px] items-start justify-center rounded-tr-2xl rounded-bl-2xl rounded-br-2xl z-[5] absolute">
      <ul className="flex flex-col gap-y-[30px] mb-5">
        <Link href={"#"}>
          <li
            className="hover:text-accent transition-all duration-[.1s] ease-in"
          >
            Home
          </li>
        </Link>
        <Link href={"#"}>
          <li
            className="hover:text-accent transition-all duration-[.1s] ease-in"
          >
            Benefits
          </li>
        </Link>
        <Link href={"#"}>
          <li
            className="hover:text-accent transition-all duration-[.1s] ease-in"
          >
            Solutions
          </li>
        </Link>
        <Link href={"#"}>
          <li
            className="hover:text-accent transition-all duration-[.1s] ease-in"
          >
            Downloads
          </li>
        </Link>
        <Link href={"#"}>
          <li
            className="hover:text-accent transition-all duration-[.1s] ease-in"
          >
            Pricing
          </li>
        </Link>
        <Link href={"#"}>
          <li
            className="hover:text-accent transition-all duration-[.1s] ease-in"
          >
            Testimonials
          </li>
        </Link>
        <Link href={"/contact"}>
          <li className="hover:text-accent transition-all duration-[.1s] ease-in">
            Request For Demo
          </li>
        </Link>
        <Link href={"/login"}>
          <li className="hover:text-accent transition-all duration-[.1s] ease-in">
            Login
          </li>
        </Link>
      </ul>
      <button className="border-[2px] py-2 px-6 rounded-md hover:bg-primary hover:text-accent transition-all duration-[.2s] ease-in border-accent text-primary bg-accent">
        Try AFANotes
      </button>
    </nav>
  );
};

function MobileMenu2() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const ref = useClickOutside(() => setIsMenuOpen(false));

  const handleMenuClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <div className="relative">
      <HiOutlineMenuAlt2
        onClick={handleMenuClick}
        size={32}
        className="cursor-pointer"
      />
      {isMenuOpen && (
        <div ref={ref} className=" transition-all duration-[.1s] ease-in">
          <Menu2 />
        </div>
      )}
    </div>
  );
}

export default MobileMenu2;
