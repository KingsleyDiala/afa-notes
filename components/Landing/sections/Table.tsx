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
      <div className="w-full max-w-[1440px] flex flex-col items-center justify-center md:space-y-[70px] space-y-[30px] lg:w-[90%]">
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
                  style={{ borderBottom: "2px solid rgba(0,0,0,0.3)" }}
                >
                  <th
                    className="w-[27%] min-h-[120px]"
                    style={{ borderRight: "2px solid rgba(0,0,0,0.3)" }}
                  >
                    Benefits List
                  </th>

                  <th
                    className="min-w-[36%] min-h-[120px] p-5  items-center space-x-3"
                    style={{ borderRight: "2px solid rgba(0,0,0,0.3)" }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-[55px] h-[55px] rounded-full bg-[#462C2A] flex items-center justify-center">
                        <Image
                          width={30}
                          height={30}
                          src="/images/icons/table/gg_menu-round.png"
                          alt="Rounded Menu"
                        />
                      </div>
                      <p>Other Teamwork Platforms</p>
                    </div>
                  </th>

                  <th className="min-w-[36%] min-h-[120px] p-5 ">
                    <div className="flex flex-row items-center space-x-3">
                      <div className="w-[55px] h-[55px] rounded-full bg-accent flex items-center justify-center">
                        <Image
                          width={30}
                          height={30}
                          src="/images/icons/table/sticky-notes 2.png"
                          alt="Rounded Menu"
                        />
                      </div>
                      <p>AFANotes Note-Sharing System</p>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody
                className="text-textBody"
                style={{ borderBottom: "2px solid rgba(0,0,0,0.3)" }}
              >
                <tr
                  style={{ borderBottom: "2px solid rgba(0,0,0,0.3)" }}
                  className="min-h-[120px] h-[120px]"
                >
                  <td
                    style={{ borderRight: "2px solid rgba(0,0,0,0.3)" }}
                    className="text-h5 font-[700]"
                  >
                    Communication channels
                  </td>
                  <td
                    style={{ borderRight: "2px solid rgba(0,0,0,0.3)" }}
                    className="p-10"
                  >
                    Overcrowded communication channels make it impossible to
                    filter and organize important messages.
                  </td>
                  <td className="p-10">
                    Simplify your communication with direct note-sharing
                    capabilities that don’t get lost in the crowd
                  </td>
                </tr>
                <tr
                  style={{ borderBottom: "2px solid rgba(0,0,0,0.3)" }}
                  className="min-h-[120px] h-[120px]"
                >
                  <td
                    style={{ borderRight: "2px solid rgba(0,0,0,0.3)" }}
                    className="text-h5 font-[700]"
                  >
                    Pages Of Messages
                  </td>
                  <td
                    style={{ borderRight: "2px solid rgba(0,0,0,0.3)" }}
                    className="p-10"
                  >
                    Digging through pages of old messages just to find that one
                    piece of vitally important information.
                  </td>
                  <td className="p-10">
                    Easy-to-use organization tools that allow your team to
                    customize their digital workspace so they can access the
                    info they need fast.
                  </td>
                </tr>
                <tr
                  style={{ borderBottom: "2px solid rgba(0,0,0,0.3)" }}
                  className="min-h-[120px] h-[120px]"
                >
                  <td
                    style={{ borderRight: "2px solid rgba(0,0,0,0.3)" }}
                    className="text-h5 font-[700]"
                  >
                    Notifications
                  </td>
                  <td
                    style={{ borderRight: "2px solid rgba(0,0,0,0.3)" }}
                    className="p-10"
                  >
                    Non-stop notifications lead to constant distractions and
                    reduced productivity.
                  </td>
                  <td className="p-10">
                    Quickly keep or delete your messages with one click,
                    preventing an overflowing inbox.
                  </td>
                </tr>
                <tr
                  style={{ borderBottom: "2px solid rgba(0,0,0,0.3)" }}
                  className="min-h-[120px] h-[120px]"
                >
                  <td
                    style={{ borderRight: "2px solid rgba(0,0,0,0.3)" }}
                    className="text-h5 font-[700]"
                  >
                    Platforms
                  </td>
                  <td
                    style={{ borderRight: "2px solid rgba(0,0,0,0.3)" }}
                    className="p-10"
                  >
                    Multiple platform integrations that don’t scale alongside
                    your growing company.
                  </td>
                  <td className="p-10">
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
            <TableCard key={index} data={item} />
          ))}
        </div>
        <div className="flex space-x-5 items-center justify-center lg:hidden">
          <ArrowLeft onclick={handleScrollLeft} />
          <ArrowRight onclick={handleScrollRight} />
        </div>
      </div>
    </section>
  );
};

export default Table;
