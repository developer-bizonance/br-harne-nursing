
"use client";

import Image from "next/image";

export default function Topbar() {
  return (
    <header className="w-full bg-white shadow-sm overflow-x-hidden">

      <div className="w-full max-w-[1800px] mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-5 md:py-6">

        <div className="flex flex-row items-center justify-between gap-2 sm:gap-3 w-full">

          {/* ================= LEFT SECTION ================= */}
          <div className="flex items-center gap-2 sm:gap-4 md:gap-6 md:ml-4 lg:ml-16 xl:ml-24 min-w-0 flex-1">

            {/* Main Logo */}
            <a href="/" className="shrink-0 block">
              <div className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] md:w-[150px] md:h-[150px] rounded-full overflow-hidden flex items-center justify-center">
                <Image
                  src="/gnm logo.jpg"
                  alt="B.R. Harne School of Nursing Logo"
                  width={170}
                  height={170}
                  priority
                  className="object-contain w-full h-full"
                />
              </div>
            </a>

            {/* Vertical Divider */}
            <div className="shrink-0 w-1 sm:w-1.5 h-20 sm:h-24 md:h-32 bg-[#e8821a]" />

            {/* College Information */}
            <div className="text-left min-w-0 flex-1 flex flex-col justify-center overflow-hidden">

              {/* Foundation */}
              <p className="text-[10px] sm:text-sm md:text-lg lg:text-xl text-red-600 font-bold uppercase tracking-wide leading-tight mb-1">
                Jai Shree Siddhivinayak Foundation
              </p>

              {/* College Name */}
              <h1 className="text-[14px] sm:text-lg md:text-2xl lg:text-3xl font-bold text-[#151b54] leading-tight mb-1">
                B. R. Harne School of Nursing (GNM)
              </h1>

              {/* Address */}
              <p className="text-[9px] sm:text-xs md:text-sm lg:text-base font-bold text-red-600 leading-tight mb-1">
                Karav, Vangani (W), Ambernath, Dist : Thane - 421503
              </p>

              {/* Affiliation */}
              <p className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-semibold text-[#2d3748] leading-tight">
                Affiliated to Maharashtra State Board of Nursing and Paramedical Education
                Recognised by: Govt. of Maharashtra MSBPN Code -1211
              </p>

            </div>
          </div>

          {/* ================= RIGHT LOGO ================= */}
          <div className="hidden sm:flex items-center shrink-0 md:mr-4 lg:mr-10 xl:mr-12">

            <a href="/" className="shrink-0 block">

              <div className="w-[60px] h-[60px] sm:w-[90px] sm:h-[90px] md:w-[150px] md:h-[150px] flex items-center justify-center">

                <Image
                  src="/gnm logo2.jpg"
                  alt="Jai Shree Siddhivinayak Foundation"
                  width={170}
                  height={170}
                  priority
                  className="object-contain w-full h-full"
                />

              </div>

            </a>

          </div>

        </div>

      </div>

    </header>
  );
}

