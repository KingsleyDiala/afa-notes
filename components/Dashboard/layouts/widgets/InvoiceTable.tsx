import React from "react";
import { GoDownload } from "react-icons/go";

const InvoiceTable: React.FC = () => {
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

            {Array(10)
              .fill(0)
              .map((item, i) => (
                <div
                  key={i}
                  className="flex text-textBody text-[14px] xs:text-[16px] text-center border-b-[1px] border-[#dbdbdb]"
                >
                  <div className="flex-1 py-5">Jul 7, 2023</div>
                  <div className="flex-1 py-5">12326947</div>
                  <div className="flex-1 py-5">VISA **** 4439</div>
                  <div className="flex-1 py-5">$174.00</div>
                  <div className="flex-1 py-5 flex justify-center items-center">
                    <GoDownload className="text-[20px] text-accent cursor-pointer xs:text-[25px]" />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceTable;
