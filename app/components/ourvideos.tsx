"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FiArrowRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";

export default function VideoGallery() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const videos = [
    {
      id: 1,
      title: "Campus Tour - B. R. Harne College of Pharmacy",
      url: "https://www.youtube.com/embed/LXb3EKWsInQ?rel=0",
    },
    {
      id: 2,
      title: "Annual Gathering & Events Highlights",
      url: "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0",
    },
    {
      id: 3,
      title: "Medical Camp & Community Service",
      url: "https://www.youtube.com/embed/tO01J-M3g0U?rel=0",
    },
    {
      id: 4,
      title: "Ayurveda Seminar & Workshop",
      url: "https://www.youtube.com/embed/ysz5S6PUM-U?rel=0",
    },
  ];

  return (
    <section className="relative z-20 w-full py-8 sm:py-12 md:py-16 bg-gradient-to-br from-[#f0faf5] to-[#fefdf8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 2xl:px-28">
        
        {/* Heading - UPDATED: Changed items-start to items-end */}
        <div className="mb-10 flex flex-row justify-between items-end gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-12 bg-[#e8821a] rounded-full"></div>
              <span className="uppercase tracking-wider text-sm font-semibold text-[#e8821a]">
                Gallery
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900">
              Our Videos
            </h2>
          </div>
          <Link
            href="/video-section"
            className="flex items-center gap-1 font-semibold text-gray-900 hover:text-[#4a9d3a]"
          >
            See more
            <FiArrowRight size={18} />
          </Link>
        </div>

        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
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
            {videos.map((video) => (
              <SwiperSlide key={video.id} className="h-auto pb-4 pt-4">
                <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 flex flex-col h-full">
                  <div className="relative w-full pt-[56.25%]">
                    <iframe
                      src={video.url}
                      title={video.title}
                      className="absolute top-0 left-0 w-full h-full opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-5 border-t border-gray-100 bg-white flex-grow">
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-[#57B745] transition-colors line-clamp-1">
                      {video.title}
                    </h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Previous */}
          {!isBeginning && (
            <button
              ref={prevRef}
              className="absolute left-0 top-1/2 -translate-y-1/2 -ml-2 sm:-ml-4 lg:-ml-6 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.15)] flex items-center justify-center text-[#57B745] hover:bg-[#57B745] hover:text-white transition"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          )}

          {/* Next */}
          {!isEnd && (
            <button
              ref={nextRef}
              className="absolute right-0 top-1/2 -translate-y-1/2 -mr-2 sm:-mr-4 lg:-mr-6 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.15)] flex items-center justify-center text-[#57B745] hover:bg-[#57B745] hover:text-white transition"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}