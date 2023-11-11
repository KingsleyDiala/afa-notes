import React from 'react';

// Icons
import { AiOutlineLeft, AiOutlineRight } from 'react-icons/ai';

interface ArrowProp {
  onclick: () => void;
}

export const ArrowLeft: React.FC<ArrowProp> = ({onclick}) => {
  return (
    <div onClick={onclick} className="p-[15px] transition-all duration-[0.1] ease-in border-[1.5px] border-[rgba(0,0,0,0.6)] rounded-full cursor-pointer bg-primary">
      <AiOutlineLeft size={20} />
    </div>
  );
};

export const ArrowRight: React.FC<ArrowProp> = ({onclick}) => {
  return (
    <div onClick={onclick} className="transition-all duration-[0.1] ease-in border-[1.5px] border-[rgba(0,0,0,0.6)] p-[15px] rounded-full cursor-pointer bg-primary">
      <AiOutlineRight size={20} />
    </div>
  );
};

