'use client'
import React, { useRef } from "react";
import Image from "next/image";

// Components
import { Divider } from "@mantine/core";
import { TableCard } from "../cards";

// Data
import { tableData } from "@/constants/Landing/data";
import { ArrowLeft, ArrowRight } from "../ buttons";

const Table = () => {
  const scrollContainer = useRef<HTMLDivElement>(null);
  const scrollContainerMid = useRef<HTMLDivElement>(null);

  const handleScrollLeft = () => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: -300, behavior: "smooth" });
    } else if (scrollContainerMid.current) {
      scrollContainerMid.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };
  const handleScrollRight = () => {
    if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: +300, behavior: "smooth" });
    } else if (scrollContainerMid.current) {
      scrollContainerMid.current.scrollBy({ left: +300, behavior: "smooth" });
    }
  };


  return (
      <section className="py-[50px] flex items-center justify-center ">
        <div
            className="w-full max-w-[1440px] flex flex-col items-center justify-center md:space-y-[70px] space-y-[30px] lg:w-[90%]">
          <div className="flex flex-col justify-center items-center space-y-3">
            <h2 className="text-[23px] w-[95%] sm:text-[34px] text-center text-black font-[700] leading-[30px] sm:leading-[1.4] sm:w-[90%] lg:text-h3 lg:w-full">
              Simplify Your Communication, One Note At A Time
            </h2>
            <Divider
                size={"7px"}
                color="#EA4E43"
                className="rounded-full w-[70%]"
            />
          </div>

          <div
              ref={scrollContainerMid}
              className="w-full hidden md:block md:overflow-x-scroll relative"
          >
            <div className="md:min-w-[1228px] md:ml-7 lg:ml-0">
              <table>
                <thead className="w-full">
                <tr
                    className="h-[120px] text-h4 font-[700] text-left"
                    style={{borderBottom: "2px solid rgba(0,0,0,0.3)"}}
                >
                  <th
                      className="w-[27%] min-h-[120px]"
                      style={{borderRight: "2px solid rgba(0,0,0,0.3)"}}
                  >
                    Benefits List
                  </th>

                  <th
                      className="min-w-[36%] min-h-[120px] p-5  items-center space-x-3"
                      style={{borderRight: "2px solid rgba(0,0,0,0.3)"}}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                          className="w-[55px] h-[55px] rounded-full bg-[#462C2A] flex items-center justify-center">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="34"
                            height="34"
                            viewBox="0 0 34 34"
                            fill="none"
                        >
                          <path
                              d="M11.3332 9.89258C10.9574 9.89258 10.5971 10.0418 10.3314 10.3075C10.0658 10.5732 9.9165 10.9335 9.9165 11.3092C9.9165 11.685 10.0658 12.0453 10.3314 12.311C10.5971 12.5767 10.9574 12.7259 11.3332 12.7259H22.6665C23.0422 12.7259 23.4026 12.5767 23.6682 12.311C23.9339 12.0453 24.0832 11.685 24.0832 11.3092C24.0832 10.9335 23.9339 10.5732 23.6682 10.3075C23.4026 10.0418 23.0422 9.89258 22.6665 9.89258H11.3332ZM9.9165 17C9.9165 16.6243 10.0658 16.2639 10.3314 15.9983C10.5971 15.7326 10.9574 15.5833 11.3332 15.5833H22.6665C23.0422 15.5833 23.4026 15.7326 23.6682 15.9983C23.9339 16.2639 24.0832 16.6243 24.0832 17C24.0832 17.3757 23.9339 17.7361 23.6682 18.0017C23.4026 18.2674 23.0422 18.4167 22.6665 18.4167H11.3332C10.9574 18.4167 10.5971 18.2674 10.3314 18.0017C10.0658 17.7361 9.9165 17.3757 9.9165 17ZM11.3332 21.2741C10.9574 21.2741 10.5971 21.4233 10.3314 21.689C10.0658 21.9547 9.9165 22.315 9.9165 22.6907C9.9165 23.0665 10.0658 23.4268 10.3314 23.6925C10.5971 23.9582 10.9574 24.1074 11.3332 24.1074H22.6665C23.0422 24.1074 23.4026 23.9582 23.6682 23.6925C23.9339 23.4268 24.0832 23.0665 24.0832 22.6907C24.0832 22.315 23.9339 21.9547 23.6682 21.689C23.4026 21.4233 23.0422 21.2741 22.6665 21.2741H11.3332Z"
                              fill="white"
                          />
                          <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M31.1666 17C31.1666 24.8243 24.8242 31.1667 16.9999 31.1667C9.17567 31.1667 2.83325 24.8243 2.83325 17C2.83325 9.17579 9.17567 2.83337 16.9999 2.83337C24.8242 2.83337 31.1666 9.17579 31.1666 17ZM28.3333 17C28.3333 20.0058 27.1392 22.8885 25.0138 25.0139C22.8884 27.1393 20.0057 28.3334 16.9999 28.3334C13.9941 28.3334 11.1115 27.1393 8.98604 25.0139C6.86063 22.8885 5.66659 20.0058 5.66659 17C5.66659 13.9943 6.86063 11.1116 8.98604 8.98616C11.1115 6.86075 13.9941 5.66671 16.9999 5.66671C20.0057 5.66671 22.8884 6.86075 25.0138 8.98616C27.1392 11.1116 28.3333 13.9943 28.3333 17Z"
                              fill="white"
                          />
                        </svg>
                      </div>
                      <p>Other Teamwork Platforms</p>
                    </div>
                  </th>

                  <th className="min-w-[36%] min-h-[120px] p-5 ">
                    <div className="flex flex-row items-center space-x-3">
                      <div
                          className="w-[55px] h-[55px] rounded-full bg-accent flex items-center justify-center">
                        <Image
                            width={30}
                            height={30}
                            src="/images/icons/table/sticky-notes 2.png"
                            alt="Rounded Menu"
                        />
                      </div>
                      <p>AFAnotes Platform</p>
                    </div>
                  </th>
                </tr>
                </thead>
                <tbody
                    className="text-textBody"
                    style={{borderBottom: "2px solid rgba(0,0,0,0.3)"}}
                >
                <tr
                    style={{borderBottom: "2px solid rgba(0,0,0,0.3)"}}
                    className="min-h-[120px] h-[120px]"
                >
                  <td
                      style={{borderRight: "2px solid rgba(0,0,0,0.3)"}}
                      className="text-h5 font-[700]"
                  >
                    Communication channels
                  </td>
                  <td
                      style={{borderRight: "2px solid rgba(0,0,0,0.3)"}}
                      className="p-10"
                  >
                    Overcrowded communication channels make it impossible to
                    filter and organize important messages.
                  </td>
                  <td className="p-10 text-black">
                    Simplify your communication with direct note-sharing
                    capabilities that don’t get lost in the crowd
                  </td>
                </tr>
                <tr
                    style={{borderBottom: "2px solid rgba(0,0,0,0.3)"}}
                    className="min-h-[120px] h-[120px]"
                >
                  <td
                      style={{borderRight: "2px solid rgba(0,0,0,0.3)"}}
                      className="text-h5 font-[700]"
                  >
                    Pages Of Messages
                  </td>
                  <td
                      style={{borderRight: "2px solid rgba(0,0,0,0.3)"}}
                      className="p-10"
                  >
                    Digging through pages of old messages just to find that one
                    piece of vitally important information.
                  </td>
                  <td className="p-10  text-black">
                    Easy-to-use organization tools that allow your team to
                    customize their digital workspace so they can access the
                    info they need fast.
                  </td>
                </tr>
                <tr
                    style={{borderBottom: "2px solid rgba(0,0,0,0.3)"}}
                    className="min-h-[120px] h-[120px]"
                >
                  <td
                      style={{borderRight: "2px solid rgba(0,0,0,0.3)"}}
                      className="text-h5 font-[700]"
                  >
                    Notifications
                  </td>
                  <td
                      style={{borderRight: "2px solid rgba(0,0,0,0.3)"}}
                      className="p-10"
                  >
                    Non-stop notifications lead to constant distractions and
                    reduced productivity.
                  </td>
                  <td className="p-10  text-black">
                    Quickly keep or delete your messages with one click,
                    preventing an overflowing inbox.
                  </td>
                </tr>
                <tr
                    style={{borderBottom: "2px solid rgba(0,0,0,0.3)"}}
                    className="min-h-[120px] h-[120px]"
                >
                  <td
                      style={{borderRight: "2px solid rgba(0,0,0,0.3)"}}
                      className="text-h5 font-[700]"
                  >
                    Platforms
                  </td>
                  <td
                      style={{borderRight: "2px solid rgba(0,0,0,0.3)"}}
                      className="p-10"
                  >
                    Multiple platform integrations that don’t scale alongside
                    your growing company.
                  </td>
                  <td className="p-10  text-black">
                    Compatible with iOS and Android devices to provide efficient
                    scalability for your long-term growth.
                  </td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div
              ref={scrollContainer}
              className="flex items-center justify-start w-full overflow-x-scroll py-4 md:hidden"
          >
            {tableData.map((item, index) => (
                <TableCard key={index} data={item}/>
            ))}
          </div>
          <div className="flex space-x-5 items-center justify-center lg:hidden">
            <ArrowLeft onclick={handleScrollLeft}/>
            <ArrowRight onclick={handleScrollRight}/>
          </div>
        </div>
      </section>
  );
};

export default Table;
