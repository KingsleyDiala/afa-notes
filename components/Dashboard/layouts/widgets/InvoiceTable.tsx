import React, {useState} from "react";
import { GoDownload } from "react-icons/go";
import { useRedux } from "@/helpers/hooks";

const InvoiceTable: React.FC = () => {

  // initialize state management
  const { selector } = useRedux();

  // grab all the payment history
  const payments: undefined = selector((state) => state.App.Auth.loggedInUser?.payment?.history);

  // Filter only transactions
  const [transactionHistory, setTransactionHistory] = useState<undefined>(payments);

  return (
      <div className="w-full bg-primary rounded-lg py-7 px-2 xs:px-4 sm:px-6 flex flex-col gap-y-4 overflow-hidden">
        <p className="font-[600] text-[19px] px-2 xs:px-5 md:px-7 opacity-80 sm:font-[700]">
          Tax Invoices
        </p>
        <div className="w-[300px] xs:w-full overflow-hidden relative">
          <div className="flex items-center justify-start overflow-x-scroll w-full relative">
            <div className="flex flex-col min-w-[700px] sm:min-w-[800px] w-full">
              <div className="flex bg-[#EFEFEF] py-4 font-bold items-center justify-center rounded-lg">
                <div className="flex-1 text-[15px] xs:text-[16px] text-center opacity-60">
                  Date
                </div>
                <div className="flex-1 text-[15px] xs:text-[16px] text-center opacity-60">
                  Invoice #
                </div>
                <div className="flex-1 text-[15px] xs:text-[16px] text-center opacity-60">
                  Method
                </div>
                <div className="flex-1 text-[15px] xs:text-[16px] text-center opacity-60">
                  Total Amount
                </div>
                <div className="flex-1 text-[15px] xs:text-[16px] text-center opacity-60">
                  Download
                </div>
              </div>

              {transactionHistory && transactionHistory.map((transactionHistory: any, i) => (
                  <div
                      key={i}
                      className="flex text-textBody text-[14px] xs:text-[16px] text-center border-b-[1px] border-[#dbdbdb]"
                  >
                    <div className="flex-1 py-5">{new Date(transactionHistory.transactionDate).toISOString().split('T')[0]}</div>
                    <div className="flex-1 py-5">{transactionHistory.invoiceNumber}</div>
                    <div className="flex-1 py-5">{`${transactionHistory.cardType} **** **** **** ${transactionHistory.last4Digits}`}</div>
                    <div className="flex-1 py-5">{`${transactionHistory.currency} ${transactionHistory.chargedAmount}`}</div>
                    <div className="flex-1 py-5 flex justify-center items-center">
                      <GoDownload className="text-[20px] text-accent cursor-pointer xs:text-[25px]" />
                    </div>
                  </div>
              ))
              }
            </div>
          </div>
        </div>
      </div>
  );
};

export default InvoiceTable;