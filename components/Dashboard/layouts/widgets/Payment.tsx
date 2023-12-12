import React, {useState} from 'react';
import { SiVisa, SiMastercard, SiAmericanexpress, SiDiscover } from 'react-icons/si';
import { FaCreditCard } from 'react-icons/fa'; // Importing from Font Awesome collection
import { CiEdit } from 'react-icons/ci';
import { useRedux } from "@/helpers/hooks";
import {makePayment} from "@/components/Dashboard/layouts/widgets/flutterwaves";
import {useSession} from "next-auth/react";

const Payment:React.FC = () => {
    // Refresh token
    const session: any = useSession();

    // initialize state management
    const { selector } = useRedux();

    // grab all the payment history
    const user: any = selector((state) => state.App.Auth.loggedInUser);

    // Get the current plan subscription
    const currentPlanId: string = user?.payment?.billingInfo?.billingId?.planId;
    const [selected, setSelected] = useState(currentPlanId);

    // check if it's a free plan
    const isPaidPlan: boolean = user?.payment?.billingInfo?.billingId.planId !== "afa_free";

    const formatDate = (date: any) => {
        const day = date.getDate();
        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
        const month = monthNames[date.getMonth()];
        const year = date.getFullYear();

        const suffixes = ["th", "st", "nd", "rd"];
        const relevantSuffix = (day % 10 <= 3 && Math.floor(day / 10) !== 1) ? suffixes[day % 10] : suffixes[0];

        return `${day}${relevantSuffix} ${month} ${year}`;
    };

    // Updated makePayment function call with necessary parameters
    const handlePaymentUpdate = () => {
        makePayment({
            personalEmail: user?.personalInfo?.email,
            personalFullName: user?.personalInfo?.fullName,
            planId: currentPlanId, // Make sure this variable is defined and updated accordingly
            personalPhoneNumber: user?.personalInfo?.personalNumber,
            refreshToken: session.data?.user.refreshToken, // Ensure session data is available
        });
        setSelected(currentPlanId);
    };


    const renderCardIcon = () => {
        const cardType = user?.payment?.cardInfo?.cardType;
       
        switch (cardType) {
            case 'VISA':
                return <SiVisa className="text-[60px] text-[#222357] xs:text-[70px]" />;
            case 'MASTERCARD':
                return <SiMastercard className="text-[60px] text-[#222357] xs:text-[70px]" />;
            case 'AMEX': // American Express card type
                return <SiAmericanexpress className="text-[60px] text-[#222357] xs:text-[65px]" />;
            case 'DISCOVER':
                return <SiDiscover className="text-[60px] text-[#222357] xs:text-[100px]" />;
            default: // Default card icon for other types
                return <FaCreditCard className="text-[60px] text-[#222357] xs:text-[55px]" />;
        }
    };

    return (
    <div className="w-full bg-primary py-7 px-3 gap-y-4 flex flex-col items-center rounded-lg max-w-[500px] lg:p-10">
      <h3 className="text-[22px] text-center font-[600] xs:text-[25px]">Payment details</h3>

        {isPaidPlan===true ? (
            <>
                <div className="flex items-center gap-x-2 h-[50px] justify-center w-full">
                    {renderCardIcon()}
                    <span className="text-[30px] m-0 p-0 font-[800] mb-3 ml-3 opacity-80 xs:text-[40px] xs:mb-6">
                        .... .... ....
                    </span>
                    <p className="opacity-80 xs:text-[18px]">{user?.payment?.cardInfo?.last4Digits}</p>
                </div>
                <div>
                    <button
                        onClick={handlePaymentUpdate}
                        className="cursor-pointer text-accent underline flex items-center justify-center gap-x-2 text-[19px]">
                        Update Payment Method <CiEdit className="text-[25px] xs:text-[30px]" />
                    </button>
                </div>
                <p className="text-[20px] text-textBody xs:text-[22px]">Next billing date</p>
                <p className="font-[700] text-accent xs:text-[18px] opacity-80">{formatDate(new Date(user?.payment?.billingInfo?.next))}</p>
            </>
                ) : (
            <>
                <p className="text-[20px] text-textBody xs:text-[22px]">Enjoy our services!</p>
                <p className="font-[700] text-accent xs:text-[18px] opacity-80">No billing cycle as we do not charge</p>
            </>
        )}
    </div>
  );
}

export default Payment;