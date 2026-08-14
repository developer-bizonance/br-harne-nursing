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

const allUpcomingEvents = [
  {
    id: 1,
    title: "Diabetic Profile Camp",
    date: "June 10, 2026",
    time: "09:00",
    location: "B. R. Harne Ayurveda, Pathology Lab",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600&h=400",
    link: "#",
  },
  {
    id: 2,
    title: "International Day of Yoga",
    date: "June 21, 2026",
    time: "08:00",
    location: "B. R. Harne Ayurvedic Medical College",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600&h=400",
    link: "#",
  },
  {
    id: 3,
    title: "Monsoon Health Checkup",
    date: "July 15, 2026",
    time: "10:00",
    location: "B. R. Harne College Clinic",
    image:
      "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=600&h=400",
    link: "#",
  },
  {
    id: 4,
    title: "Ayurveda Research Seminar",
    date: "August 05, 2026",
    time: "09:30",
    location: "Main Auditorium",
    image:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=600&h=400",
    link: "#",
  },
  {
    id: 5,
    title: "Guest Lecture: Modern Ayurveda",
    date: "September 12, 2026",
    time: "11:00",
    location: "Seminar Hall 2",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600&h=400",
    link: "#",
  },
];

export default function UpcomingEventsPage() {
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
              Upcoming Events
            </h2>
          </div>
        </div>

        {/* Cards - Reduced gap slightly for mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {allUpcomingEvents.map((event) => (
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