import React from "react";
import Image from "next/image";

// Assets
import Logo from "../../../public/images/Afanotes logo.png";

// Components
import { BasicButton } from "../buttons";

const CTA = () => {
  return (
    <section className="flex flex-col justify-center items-center py-[100px]">
      <Image src={Logo} alt="Logo" width={80} />
      <h3 className="text-h3 font-[700] mb-8 mt-4 text-center">
        Got A Question? <br />
        We’ve Got Answers
      </h3>
      <BasicButton
        link="/contact"
        label="Reach Us"
        styles={"w-[200px] h-[50px]"}
      />
    </section>
  );
};

export default CTA;
