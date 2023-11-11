import React from 'react';

// Hooks
import { useWindowScroll } from "@mantine/hooks";

// Icons
import { AiOutlineArrowUp } from 'react-icons/ai';

const ScrollToTop = () => {
  const [scroll, scrollTo] = useWindowScroll();

  return (
    <div
      onClick={() => scrollTo({ y: 0 })}
      className={`${scroll.y > 100 ? 'opacity-[100%]': 'opacity-[0%]'} ${scroll.y > 100 ? 'opacity-[100%]': 'opacity-[0%]'} w-[40px] xs:w-[50px] xs:h-[50px] h-[40px] flex items-center justify-center shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] right-[5%] bottom-[8%] rounded-xl z-[5] bg-accent fixed hover:transform hover:scale-[1.1] transition-all duration-[.3s] ease-in cursor-pointer`}
    >
      <AiOutlineArrowUp color="white" size={25} />
    </div>
  );
}

export default ScrollToTop;
