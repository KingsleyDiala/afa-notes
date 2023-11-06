import Image from "next/image";
import React from "react";

export interface TableCardProps {
  data: {
    heading: string;
    tableData: string[];
    icon?: string;
  };
}

interface Props {
  data: TableCardProps;
}


const TableCard = ({ data }: Props) => {
  return (
    <div className="min-w-[280px] xs:min-w-[90vw] sm:min-w-[60%] h-fit min-h-[400px] xs:min-h-[600px] px-[20px] flex flex-col justify-center items-center shadow-[0px_0px_20px_0px_rgba(0,0,0,0.2)] rounded-2xl py-5 mx-[10px]">
      <div className="flex items-center space-x-2">
        {data.data.icon ? (
          <div className="min-w-[54px] min-h-[54px] flex justify-center items-center rounded-full bg-accent ">
            <Image
              width={38}
              height={38}
              src={data.data.icon}
              alt="Sticky note icon"
              className="w-[38px]"
            />
          </div>
        ) : (
          ""
        )}
        <h5 className="font-[700] text-[19px]">{data.data.heading}</h5>
      </div>

      {data.data.tableData.map((item, index) => (
        <div
          key={index}
          className="text-textBody border-[rgba(0,0,0,.1] text-[16px] border-b-[2px] py-[25px] w-full"
        >
          <p>{item}</p>
        </div>
      ))}
    </div>
  );
};

export default TableCard;
