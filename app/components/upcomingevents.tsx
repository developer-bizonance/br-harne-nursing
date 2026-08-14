"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiArrowRight,
} from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";

export default function UpcomingEvents() {
  const events = [
    {
      id: 1,
      title: "Diabetic Profile Camp",
      date: "10 June 2026",
      time: "09:00 AM",
      location: "B. R. Harne Ayurveda Pathology Lab",
      image:
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80",
      link: "/upcoming-events/diabetic-profile-camp",
    },
    {
      id: 2,
      title: "International Day of Yoga",
      date: "21 June 2026",
      time: "08:00 AM",
      location: "College Campus",
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=80",
      link: "#",
    },
    {
      id: 3,
      title: "Monsoon Health Checkup",
      date: "15 July 2026",
      time: "10:00 AM",
      location: "College Clinic",
      image:
        "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=700&q=80",
      link: "/upcoming-events/health-checkup",
    },
    {
      id: 4,
      title: "Ayurveda Research Seminar",
      date: "05 August 2026",
      time: "09:30 AM",
      location: "Main Auditorium",
      image:
        "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=700&q=80",
      link: "/upcoming-events/research-seminar",
    },
  ];

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  return (
    // Outer wrapper - removed min-h-screen & centering, added natural vertical padding
    <div className="w-full bg-slate-50 px-6 sm:px-12 lg:px-22 py-8 sm:py-12">
      {/* Inner container with smaller max-width and centered */}
      <div className="w-full max-w-5xl mx-auto">
        {/* Heading */}
        <div className="flex justify-between items-center mb-6 sm:mb-10">
          <div className="flex items-center">
            <div className="w-1.5 h-6 sm:h-8 bg-[#e8821a] rounded-full mr-2 sm:mr-3"></div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
              Upcoming Events
            </h2>
          </div>

          <Link
            href="/upcoming-events"
            className="flex items-center gap-1 font-semibold text-gray-900 hover:text-[#4a9d3a] text-sm sm:text-base"
          >
            See more
            <FiArrowRight size={18} />
          </Link>
        </div>

        {/* Swiper */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1} // mobile default
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              // mobile: 1 card
              640: {
                slidesPerView: 1,
              },
              // tablet: 2 cards
              768: {
                slidesPerView: 2,
              },
              // desktop: 3 cards in front, rest scrollable
              1024: {
                slidesPerView: 3,
              },
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              // @ts-ignore
              swiper.params.navigation.prevEl = prevRef.current;
              // @ts-ignore
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            onSlideChange={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            onInit={(swiper) => {
              setIsBeginning(swiper.isBeginning);
              setIsEnd(swiper.isEnd);
            }}
            className="pb-8"
          >
            {events.map((event) => (
              <SwiperSlide key={event.id} className="h-auto pb-4">
                <div className="bg-white rounded-xl border border-gray-100 shadow-lg flex flex-col h-full transition duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden">
                  <div className="relative h-44 rounded-xl overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-base font-semibold text-gray-800 mb-3">
                      {event.title}
                    </h3>

                    <div className="space-y-2 flex-grow">
                      <div className="flex items-center text-gray-600">
                        <FiCalendar className="mr-3 text-[#e8821a]" size={18} />
                        <span className="text-sm">{event.date}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <FiClock className="mr-3 text-[#57B745]" size={18} />
                        <span className="text-sm">{event.time}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <FiMapPin className="mr-3 text-red-500" size={18} />
                        <span className="text-sm">{event.location}</span>
                      </div>
                    </div>

                    <div className="mt-6 flex justify-end">
                      {event.title === "International Day of Yoga" ? (
                        <a
                          href="/International Yoga day2026.f4450d3b198784581536.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center bg-[#57B745] hover:bg-[#4a9d3a] text-white px-4 py-2 rounded-full text-sm font-semibold cursor-pointer"
                        >
                          View Details
                          <FiArrowRight
                            size={16}
                            className="ml-1 transition-transform group-hover:translate-x-1"
                          />
                        </a>
                      ) : (
                        <button
                          onClick={(e) => e.preventDefault()}
                          className="group inline-flex items-center bg-[#57B745] hover:bg-[#4a9d3a] text-white px-4 py-2 rounded-full text-sm font-semibold cursor-pointer"
                        >
                          View Details
                          <FiArrowRight
                            size={16}
                            className="ml-1 transition-transform group-hover:translate-x-1"
                          />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Previous Button */}
          {!isBeginning && (
            <button
              ref={prevRef}
              className="absolute left-0 top-1/2 -translate-y-1/2 -ml-5 z-20 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-[#57B745] hover:bg-[#57B745] hover:text-white transition"
            >
              <svg
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          )}

          {/* Next Button */}
          {!isEnd && (
            <button
              ref={nextRef}
              className="absolute right-0 top-1/2 -translate-y-1/2 -mr-5 z-20 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-[#57B745] hover:bg-[#57B745] hover:text-white transition"
            >
              <svg
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}