import React, {useState} from 'react';
import { CiEdit } from 'react-icons/ci';
import Link from 'next/link';
import { useRedux } from "@/helpers/hooks";

const BillingInfo: React.FC = () => {
    // initialize state management
    const { selector } = useRedux();

    // grab all the payment history
    const user: any = selector((state) => state.App.Auth.loggedInUser);

    // check if it's a free plan
    const isPaidPlan: boolean = user?.payment?.billingInfo?.billingId.planId !== "afa_free";

  return (
    <div className="w-full text-left bg-primary py-10 lg:py-10 px-6 gap-y-4 flex flex-col md:px-10 rounded-2xl max-w-[600px] lg:px-16">
      <h3 className="font-[600] text-[20px] xs:text-[24px]">
        Billing Information
      </h3>
      {isPaidPlan===true ? (
          <>
              <div className="w-full flex flex-col gap-y-2 text-[16px] xs:text-[19px]">
                  <p className="text-textBody">{user?.payment?.cardName}</p>
                  <p className="text-textBody">{user?.businessInfo?.businessName}</p>
                  <p className="text-textBody">{`${user?.businessInfo?.businessAddress?.street} ${user?.businessInfo?.businessAddress?.city} ${user?.businessInfo?.businessAddress?.zipCode}`}</p>
                  <p className="text-textBody">{`${user?.businessInfo?.businessAddress?.state} ${user?.businessInfo?.businessAddress?.country}`}</p>
                  <p className="text-textBody">VAT Number: {user?.businessInfo?.businessTaxId}</p>
              </div>
              <Link href={'/dashboard'}>
                  <p className="cursor-pointer text-accent underline flex items-center gap-x-2 text-[19px]">
                      Update Billing Information{" "}
                      <CiEdit className="text-[25px] xs:text-[25px]" />
                  </p>
              </Link>
          </>
          ) : (
          <>
              <p className="text-[20px] text-textBody xs:text-[22px]">Enjoy our services!</p>
              <p className="font-[700] text-accent xs:text-[18px] opacity-80">No billing information required</p>
          </>
      )}

    </div>
  );
}

export default BillingInfo;