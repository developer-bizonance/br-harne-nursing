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

export default function ConductedEvents() {
  const events = [
    {
      id: 1,
      title: "World Earth Day 2025",
      date: "06 March 2025",
      time: "10:00 AM",
      location: "B. R. Harne School of Nursing (GNM)",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf9Yw8oICRLyXTgYZfuVarMub_IYVQSlCKVDjQfXOoC4dzEp1mB6jRTBA&s=10",
      link: "/events/world-earth-day",
    },
    {
      id: 2,
      title: "World Liver Day 2025",
      date: "19 April 2025",
      time: "09:30 AM",
      location: "B. R. Harne Ayurveda Seminar Hall",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDm4ErTEZaLwM9_z6JGeFZTjVqGj4Z303sNF3vRcY7JmftELl_sU7N6pmR&s=10",
      link: "/events/world-liver-day",
    },
    {
      id: 3,
      title: "Cancer Day Celebration 2025",
      date: "24 January 2025",
      time: "10:00 AM",
      location: "B. R. Harne College Campus",
      image:
        "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&q=80&w=600&h=400",
      link: "/events/cancer-day",
    },
    {
      id: 4,
      title: "Mental Health Day Celebration 2024",
      date: "01 December 2024",
      time: "09:00 AM",
      location: "Main Auditorium",
      image:
        "https://images.unsplash.com/photo-1493836512294-502baa1986e2?auto=format&fit=crop&q=80&w=600&h=400",
      link: "/events/mental-health-day",
    },
    {
      id: 5,
      title: "Orientation Program for Academic Year 2024-25",
      date: "03 August 2024",
      time: "09:00 AM",
      location: "Main Auditorium",
      // TODO: replace with your real event photo, e.g. "/events/orientation-program.jpg"
      image:
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600&h=400",
      link: "/events/orientation-program",
    },
    {
      id: 6,
      title: "Group Day",
      date: "07 September 2024",
      time: "10:00 AM",
      location: "B. R. Harne College Campus",
      // TODO: replace with your real event photo, e.g. "/events/blood-donation.jpg"
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO2RYcTeNW4JN6-kOvCciJ0XWtTCBvAEyHvrW5lBHh5Q&s=10",
      link: "/events/group",
    },
    {
      id: 7,
      title: "Lamp Lighting Ceremony",
      date: "18 April 2024",
      time: "10:00 AM",
      location: "B. R. Harne School of Nursing (GNM)",
      // TODO: replace with your real event photo, e.g. "/events/lamp-lighting.jpg"
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGWJ7cVuZaFvmqsGkcha0st-Edeb5uu8_DztTp5LqHWA&s=10",
      link: "/events/lamp-lighting",
    },
    {
      id: 8,
      title: "Mudra Sports Day",
      date: "15 February 2024",
      time: "09:00 AM",
      location: "B. R. Harne College Campus",
      // TODO: replace with your real event photo, e.g. "/events/mudra-sports-day.jpg"
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600&h=400",
      link: "/events/mudra-sports-day",
    },
  ];

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    // Outer wrapper - matching UpcomingEvents: natural height, no min-h-screen
    <div className="w-full bg-slate-50 px-6 sm:px-12 lg:px-22 py-8 sm:py-12">
      {/* Inner container with smaller max-width and centered */}
      <div className="w-full max-w-5xl mx-auto">
        {/* Heading */}
        <div className="flex justify-between items-center mb-6 sm:mb-10">
          <div className="flex items-center">
            <div className="w-1.5 h-6 sm:h-8 bg-[#e8821a] rounded-full mr-2 sm:mr-3"></div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
              Conducted Events
            </h2>
          </div>

          <Link
            href="/conduct-events"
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
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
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
            className="pb-8"
          >
            {events.map((event) => (
              <SwiperSlide key={event.id} className="h-full pb-4">
                <div className="bg-white rounded-xl border border-gray-100 shadow-lg overflow-hidden flex flex-col h-full transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-44">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-base font-semibold text-gray-800 mb-3 min-h-[3rem]">
                      {event.title}
                    </h3>

                    <div className="space-y-2 flex-grow">
                      <div className="flex items-center text-gray-600">
                        <FiCalendar
                          className="mr-3 text-[#e8821a]"
                          size={18}
                        />
                        <span className="text-sm">{event.date}</span>
                      </div>  

                      <div className="flex items-center text-gray-600">
                        <FiClock
                          className="mr-3 text-[#57B745]"
                          size={18}
                        />
                        <span className="text-sm">{event.time}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <FiMapPin
                          className="mr-3 text-red-500"
                          size={18}
                        />
                        <span className="text-sm">
                          {event.location}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 flex justify-end">
                      <Link
                        href={event.link}
                        className="inline-flex items-center bg-[#57B745] hover:bg-[#4a9d3a] text-white px-4 py-2 rounded-full text-sm font-semibold cursor-pointer transition-colors"
                      >
                        View Details
                        <FiArrowRight
                          size={16}
                          className="ml-1 transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Previous Button */}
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

          {/* Next Button */}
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
        </div>
      </div>
    </div>
  );
}