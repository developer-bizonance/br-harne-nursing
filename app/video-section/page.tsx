import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Our Videos | B. R. Harne Ayurvedic Medical College",
  description:
    "Watch videos, seminars, workshops and campus activities of B. R. Harne Ayurvedic Medical College.",
};

const videos = [
  {
    id: 1,
    title: "Campus Tour - B. R. Harne Ayurvedic Medical College",
    url: "https://www.youtube.com/embed/LXb3EKWsInQ",
  },
  {
    id: 2,
    title: "Annual Gathering & Events Highlights",
    url: "https://www.youtube.com/embed/ScMzIvxBSi4",
  },
  {
    id: 3,
    title: "Medical Camp & Community Service",
    url: "https://www.youtube.com/embed/tO01J-M3g0U",
  },
  {
    id: 4,
    title: "Ayurveda Seminar & Workshop",
    url: "https://www.youtube.com/embed/ysz5S6PUM-U",
  },
  {
    id: 5,
    title: "Sports Day Highlights",
    url: "https://www.youtube.com/embed/ysz5S6PUM-U",
  },
  {
    id: 6,
    title: "Cultural Festival Performances",
    url: "https://www.youtube.com/embed/J---aiyznGQ",
  },
];

export default function VideosPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 
         FIX: Changed huge px-20 to responsive padding. 
         Mobile: px-4, Tablet: px-6/10, Desktop/Large: px-20/40/60 
      */}
      <section className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40 2xl:px-60 py-14">

        {/* Heading */}
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center">
            <div className="w-1.5 h-8 bg-[#e8821a] rounded-full mr-3"></div>
            <h2 className="text-3xl font-bold text-gray-900">
              Our Videos
            </h2>
          </div>
        </div>

        {/* Video Cards - Reduced gap slightly for mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">

          {videos.map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 flex flex-col"
            >
              {/* Video */}
              <div className="relative w-full pt-[56.25%] border-b border-gray-100">
                <iframe
                  src={video.url}
                  title={video.title}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
                  {video.title}
                </h3>
              </div>
            </div>
          ))}

        </div>
      </section>
    </div>
  );
}