"use client";

import { useState } from "react";
import Link from "next/link";

type EventItem = {
  date: string;
  year: string;
  event: string;
  link: string;
};

export default function EventsPage() {
  const [selectedYear, setSelectedYear] = useState("All Activities");

  const events: EventItem[] = [
    {
      date: "22/04/2025",
      year: "2025",
      event: "World Earth Day 2025",
      link: "/events/world-earth-day",
    },
    {
      date: "19/04/2025",
      year: "2025",
      event: "World Liver Day",
      link: "/events/world-liver-day",
    },
    {
      date: "04/02/2025",
      year: "2025",
      event: "Cancer Day Celebration",
      link: "/events/cancer-day",
    },
    {
      date: "01/12/2024",
      year: "2024",
      event: "Mental Health Day Celebration",
      link: "/events/mental-health-day",
    },
    {
      date: "03/08/2024",
      year: "2024",
      event: "Orientation Program for Academic Year 2024-25",
      link: "/events/orientation-program",
    },
    {
      date: "07/09/2024",
      year: "2024",
      event: "Group",
      link: "/events/group",
    },
    {
      date: "18/04/2024",
      year: "2024",
      event: "Lamp Lighting Ceremony",
      link: "/events/lamp-lighting",
    },
    {
      date: "15/02/2024",
      year: "2024",
      event: "Mudra Sports Day",
      link: "/events/mudra-sports-day",
    },
  ];

  const filteredEvents =
    selectedYear === "All Activities"
      ? events
      : events.filter((item) => item.year === selectedYear);

  const filters = ["All Activities", "2025", "2024"];

  return (
    <main className="bg-[#f8fafc] ">

      {/* PAGE HEADER */}
      <section className="bg-[#f8fafc] py-10">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-3">

          <h1 className="flex items-center gap-4 text-3xl md:text-3xl font-bold text-[#263238]">

            <span className="w-[5px] h-10 bg-[#151b54] rounded-full shrink-0" />

            College Events & Activities

          </h1>

        </div>
      </section>


      {/* EVENTS SECTION */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-0.5">

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap items-center gap-3 mb-8">

          {filters.map((filter) => {
            const active = selectedYear === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedYear(filter)}
                className={`
                  px-5 py-2.5 rounded-md text-sm font-medium
                  border transition-all duration-300
                  ${
                    active
                      ? "bg-[#151b54] text-white border-[#151b54] shadow-sm"
                      : "bg-white text-[#263238] border-gray-200 hover:bg-[#f0f8ff] hover:text-[#151b54] hover:border-[#151b54]"
                  }
                `}
              >
                {filter}
              </button>
            );
          })}

        </div>


        {/* EVENTS TABLE */}
        <div className="overflow-x-auto rounded-lg border border-gray-200">

          <table className="w-full min-w-[650px] border-collapse text-[14px]">

            {/* TABLE HEADER */}
            <thead>

              <tr className="bg-[#151b54] text-white">

                <th className="px-5 py-3.5 text-left font-semibold border border-[#151b54] w-[160px]">
                  Date
                </th>

                <th className="px-5 py-3.5 text-left font-semibold border border-[#151b54]">
                  Event
                </th>

                <th className="px-5 py-3.5 text-center font-semibold border border-[#151b54] w-[120px]">
                  Links
                </th>

              </tr>

            </thead>


            {/* TABLE BODY */}
            <tbody>

              {filteredEvents.length > 0 ? (
                filteredEvents.map((item, index) => (

                  <tr
                    key={`${item.date}-${item.event}`}
                    className={`
                      transition-colors duration-200
                      ${
                        index % 2 === 0
                          ? "bg-white"
                          : "bg-[#f8fafc]"
                      }
                      hover:bg-[#f0f8ff]
                    `}
                  >

                    {/* DATE */}
                    <td className="px-5 py-4 text-gray-600 border border-gray-200 align-middle whitespace-nowrap">

                      {item.date}

                    </td>


                    {/* EVENT */}
                    <td className="px-5 py-4 text-gray-700 border border-gray-200 align-middle">

                      <span className="font-medium">
                        {item.event}
                      </span>

                    </td>


                    {/* VIEW */}
                    <td className="px-5 py-4 text-center border border-gray-200 align-middle">

                      <Link
                        href={item.link}
                        className="inline-flex items-center justify-center px-4 py-1.5 rounded-md text-sm font-medium text-[#151b54] bg-[#f0f8ff] hover:bg-[#151b54] hover:text-white border border-[#151b54]/10 transition-all duration-300"
                      >
                        View
                      </Link>

                    </td>

                  </tr>

                ))
              ) : (

                <tr>

                  <td
                    colSpan={3}
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No events available for this year.

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>

    </main>
  );
}