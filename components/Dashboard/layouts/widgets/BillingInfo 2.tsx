import React from 'react';
import { CiEdit } from 'react-icons/ci';

const BillingInfo: React.FC = () => {
  return (
    <div className="w-full text-left bg-primary py-7 lg:py-10 px-6 gap-y-4 flex flex-col md:px-10 rounded-lg max-w-[600px] lg:px-16">
      <h3 className="font-[600] text-[20px] xs:text-[24px]">
        Billing Information
      </h3>
      <div className="w-full flex flex-col gap-y-2 text-[16px] xs:text-[19px]">
        <p className="text-textBody">David Praise Chukwuma Kalu</p>
        <p className="text-textBody">Coneura Limited</p>
        <p className="text-textBody">Lapgendad 10</p>
        <p className="text-textBody">Erfurt, Medugari 23456</p>
        <p className="text-textBody">Abuja</p>
        <p className="text-textBody">VAT Number: DE12345677</p>
      </div>
      <p className="cursor-pointer text-accent underline flex items-center gap-x-2 text-[19px]">
        Update Payment Method <CiEdit className="text-[25px] xs:text-[25px]" />
      </p>
    </div>
  );
}

export default BillingInfo;