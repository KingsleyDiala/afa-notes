import React, {useState } from 'react';
import { RadioGroup } from "@headlessui/react";
import { AiOutlineArrowRight } from "react-icons/ai";


const plans = [
  {
    name: "AFA Free",
    price: "0",
    cpus: "6 CPUs",
    disk: "160 GB SSD disk",
  },
  {
    name: "AFA Business",
    price: "4.56",
    cpus: "8 CPUs",
    disk: "512 GB SSD disk",
  },
  {
    name: "AF Plus",
    price: "5.34",
    cpus: "12 CPUs",
    disk: "1024 GB SSD disk",
  },
  {
    name: "AFA Enterprise",
    price: "10.58",
    cpus: "6 CPUs",
    disk: "160 GB SSD disk",
  },
];


interface Props {
  
}

const MyComponent: React.FC<Props> = ({ /* Destructure props here */ }) => {
  const [selected, setSelected] = useState(plans[0].name);

  return (
    <div className="flex flex-col gap-y-5 items-start justify-center w-[100%] h-fit px-3 md:px-7 py-7 bg-primary rounded-lg">
      <h3 className="font-[600] text-[22px] text-left">Current Plan</h3>
      <RadioGroup value={selected} onChange={setSelected} className={"w-full"}>
        <RadioGroup.Label className="sr-only">Plan</RadioGroup.Label>
        <div className="space-y-2 w-[100%] relative flex flex-col gap-y-2 md:flex-row md:gap-x-3 lg:items-center md:flex-wrap">
          {plans.map((plan) => (
            <RadioGroup.Option
              key={plan.name}
              value={plan.name}
              className={({ active, checked }) =>
                `w-full
                  ${checked ? "ring-[2.5px] ring-accent" : "bg-white"}
                    relative flex cursor-pointer rounded-lg px-3 h-[80px] xs:h-[90px] shadow-[0px_0px_15px_0px_rgba(0,0,0,0.1)] focus:outline-none ${
                      checked ? "lg:w-[35%] md:min-w-[320px] " : "lg:w-[20%] md:min-w-[200px]"
                    }`
              }
            >
              {({ active, checked }) => (
                <>
                  <div className="flex w-[100%] items-center justify-between">
                    <div className="flex items-center w-full">
                      <div className="text-sm w-full flex flex-col gap-y-2 xs:gap-y-3 h-full">
                        <RadioGroup.Label
                          as="p"
                          className={`font-[700] text-[15px] xs:text-[19px]`}
                        >
                          {plan.name}
                        </RadioGroup.Label>
                        <RadioGroup.Description
                          as="span"
                          className={"flex items-center justify-between h-[40px] sm:h-[60px"}
                        >
                          {checked ? (
                            <p className="text-[11px] xs:text-[15px] text-accent underline cursor-pointer">
                              Cancel Subscription
                            </p>
                          ) : (
                            <p className=" font-[800] text-accent text-[15px] cursor-pointer opacity-80 xs:text-[20px]">
                              ${plan.price}
                            </p>
                          )}
                          {checked ? (
                            <p className="px-3 py-1 bg-accent rounded-full text-primary text-[10px] xs:text-[13px] font-[600] transition-all duration-200 ease-in-out cursor-pointer">
                              Currently active
                            </p>
                          ) : (
                            <p className="text-accent text-[12px] xs:text-[15px] underline flex justify-center items-center gap-x-1 transition-all duration-200 ease-in-out">
                              Buy Now{" "}
                              <AiOutlineArrowRight className="text-[13px] xs:text-[15px]" />
                            </p>
                          )}
                        </RadioGroup.Description>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </RadioGroup.Option>
          ))}
        </div>
      </RadioGroup>
    </div>
  );
};

export default MyComponent;
