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
  title: "Upcoming Events | B. R. Harne Ayurvedic Medical College",
  description:
    "Explore all upcoming events, seminars, and camps at B. R. Harne Ayurvedic Medical College.",
};

const ConductEvents = [
  {
    id: 1,
    title: "World Earth Day 2025",
    date: "06 March 2025",
    time: "10:00 AM",
    location: "B. R. Harne Ayurvedic Medical College",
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
    time: "07:00 AM",
    location: "College Grounds",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600&h=400",
    link: "/events/orientation-program",
  },
  {
    id: 6,
    title: "Group Day",
    date: "07 September 2024",
    time: "11:00 AM",
    location: "Botany Lab",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO2RYcTeNW4JN6-kOvCciJ0XWtTCBvAEyHvrW5lBHh5Q&s=10",
    link: "/events/group",
  },
  {
    id: 7,
    title: "Lamp Lighting Ceremony",
    date: "18 April 2024",
    time: "11:00 AM",
    location: "Botany Lab",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGWJ7cVuZaFvmqsGkcha0st-Edeb5uu8_DztTp5LqHWA&s=10",
    link: "/events/lamp-lighting",
  },
  {
    id: 8,
    title: "Mudra Sports Day",
    date: "15 February 2024",
    time: "11:00 AM",
    location: "Botany Lab",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600&h=400",
    link: "/events/mudra-sports-day",
  },
];

export default function ConductedEventsPage() {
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
              Conduct Events
            </h2>
          </div>
        </div>

        {/* Cards - Reduced gap slightly for mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {ConductEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-44 w-full">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-base font-semibold text-gray-800 mb-3">
                  {event.title}
                </h3>
                <div className="space-y-2 flex-grow mb-5">
                  <div className="flex items-center text-gray-600">
                    <Calendar
                      size={16}
                      className="mr-2 text-[#e8821a] shrink-0"
                    />
                    <span className="text-xs">{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock
                      size={16}
                      className="mr-2 text-[#57B745] shrink-0"
                    />
                    <span className="text-xs">{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin
                      size={16}
                      className="mr-2 text-red-500 shrink-0"
                    />
                    <span className="text-xs line-clamp-1">
                      {event.location}
                    </span>
                  </div>
                </div>
                <div className="mt-auto flex justify-end">
                  <Link
                    href={event.link}
                    className="inline-flex items-center bg-[#57B745] hover:bg-[#4a9d3a] text-white px-4 py-2 rounded-full text-xs font-semibold transition-colors group"
                  >
                    View Details
                    <ArrowRight
                      size={14}
                      className="ml-1 group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}