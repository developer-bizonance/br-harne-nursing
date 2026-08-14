"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useRef, useState, useEffect } from "react";

const institutes = [
  {
    title: "Jai Shree Siddhivinayak Foundation",
    image:
      "https://www.brharneayurved.in/assets/images/logos/foundation.jpeg",
    link: "#",
  },
  {
    title: "B. R. Harne College of Engineering & Technology",
    image: "/new_logo3.webp",
    link: "https://brharnetc.edu.in/index.php",
  },
  {
    title: "B. R. Harne College of Pharmacy",
    image:
      "https://www.brharneayurved.in/assets/images/logos/pharmacy.png",
    link: "http://brharnepharmacy.in/",
  },
  {
    title: "B. R. Harne Ayurvedic Medical College",
    image: "/new_logo2.webp",

    link: "https://brharneayurved.in/",
  },
  {
    title: "B. R. Harne College of Physiotherapy",
    image:
      "https://www.brharneayurved.in/assets/images/logos/Physiotherapy.png",
    link: "https://brharnephysiotherapy.com/",
  },
];

export default function OurInstitutes() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile view
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // same as md breakpoint
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto‑scroll on mobile
  useEffect(() => {
    if (!isMobile) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % institutes.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isMobile]);

  // Scroll to the current card
  useEffect(() => {
    if (!isMobile || !scrollRef.current) return;
    const container = scrollRef.current;
    const child = container.children[currentIndex] as HTMLElement;
    if (child) {
      container.scrollTo({
        left: child.offsetLeft,
        behavior: "smooth",
      });
    }
  }, [currentIndex, isMobile]);

  return (
    // Reduced bottom padding on mobile (py‑4 instead of py‑8)
    <section className="py-4 sm:py-12 md:py-16 bg-gradient-to-br from-[#f0faf5] to-[#fefdf8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 2xl:px-28">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-12 rounded-full bg-[#e8821a]" />
              <span className="text-sm uppercase tracking-[0.2em] font-semibold text-[#e8821a]">
                B.R. Harne Group
              </span>
            </div>

            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 font-[var(--font-playfair)]">
              Our Other Institutes
            </h2>
          </div>
        </div>

        {/* Mobile: horizontal auto‑scroll container — 2 cards visible at a time */}
        <div
          ref={scrollRef}
          className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-3 pb-2 hide-scrollbar"
        >
          {institutes.map((item, index) => (
            <Link
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl p-4 flex flex-col items-center border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 min-h-[200px] w-[calc(50%-6px)] flex-shrink-0 snap-start"
            >
              {/* Logo */}
              <div className="relative w-full h-20 mb-3 flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  unoptimized
                  className="object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Title */}
              <h3 className="text-center text-xs font-medium text-gray-700 leading-snug flex-grow flex items-center group-hover:text-[#57B745] transition-colors mb-3">
                {item.title}
              </h3>

              {/* Read More */}
              <div className="flex items-center gap-1 text-xs font-semibold text-[#57B745] mt-auto">
                Read More
                <ExternalLink size={12} />
              </div>
            </Link>
          ))}
        </div>

        {/* Desktop: grid layout (unchanged) */}
        <div className="hidden md:grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {institutes.map((item, index) => (
            <Link
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl p-6 flex flex-col items-center border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 min-h-[220px] max-w-[220px] w-full mx-auto"
            >
              {/* Logo */}
              <div className="relative w-full h-24 mb-4 flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  unoptimized
                  className="object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Title */}
              <h3 className="text-center text-sm font-medium text-gray-700 leading-snug flex-grow flex items-center group-hover:text-[#57B745] transition-colors mb-4">
                {item.title}
              </h3>

              {/* Read More */}
              <div className="flex items-center gap-1 text-xs font-semibold text-[#57B745] mt-auto">
                Read More
                <ExternalLink size={12} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Hide scrollbar on mobile */}
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}