import {
  Landmark,
  Building2,
  FileCheck,
  Mail,
  Phone,
  MapPin,
  BellRing,
  ChevronRight,
} from "lucide-react";

const notices = [
  {
    href: "/admission",
    text: "Admission Open for AY 2026-27",
    isNew: true,
  },
  {
    href: "https://chat.whatsapp.com/lQDhab16qHsArgG2H5d9FQ",
    text: "Join Admission Inquiry Group",
    isNew: true,
  },
];

const socialLinks = [
  {
    href: "https://www.instagram.com/brharnecollegeofpharmacy",
    label: "Instagram",
    hoverClass: "hover:text-pink-600",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
  {
    href: "https://www.facebook.com/brhcop/",
    label: "Facebook",
    hoverClass: "hover:text-blue-600",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    href: "https://youtube.com/@brhamc",
    label: "YouTube",
    hoverClass: "hover:text-red-600",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    href: "https://www.linkedin.com/in/b-r-harne-college-of-pharmacy-536127325",
    label: "LinkedIn",
    hoverClass: "hover:text-blue-700",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

export default function InstitutionDetails() {
  return (
    <div className="max-w-7xl mx-auto pl-2 pr-3 sm:px-6 md:px-8 lg:px-12 xl:px-20 2xl:px-28 py-4 sm:py-8 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">

        {/* Institution Details Card */}
        <div className="lg:col-span-1 transform transition-all duration-300 hover:-translate-y-1">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col h-full">

            {/* Header */}
            <div className="bg-[#57B745] px-5 sm:px-6 py-4 flex items-center justify-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <Landmark className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-white font-bold text-base tracking-wide capitalize font-sans">
                Institution Details
              </h2>
            </div>

            <div className="p-5 sm:p-6 space-y-4 text-sm flex-1">

              {/* Registration / codes */}
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                <span className="text-slate-600 font-medium flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#57B745]" />
                  MNC Reg. No.
                </span>
                <span className="font-bold text-[#57B745]">PC-2024-678</span>
              </div>

              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                <span className="text-slate-600 font-medium flex items-center gap-2">
                  <FileCheck className="w-3.5 h-3.5 text-[#57B745]" />
                  College Code
                </span>
                <span className="font-bold text-[#57B745]">MU 121111</span>
              </div>

              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                <span className="text-slate-600 font-medium flex items-center gap-2">
                  <FileCheck className="w-3.5 h-3.5 text-[#57B745]" />
                  MSBNPE Code
                </span>
                <span className="font-bold text-[#57B745]">3183</span>
              </div>

              {/* Contact info */}
              <div className="pt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-3.5 h-3.5 text-[#57B745]" />
                  </div>
                  <a
                    href="mailto:brharnepharmacy@gmail.com"
                    className="text-slate-600 hover:text-[#57B745] transition-colors break-all mt-1.5 font-medium"
                  >
                    brharnenursing@gmail.com
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-3.5 h-3.5 text-[#57B745]" />
                  </div>
                  <div className="flex flex-wrap gap-1 sm:gap-2 text-slate-600 mt-1.5 font-medium">
                    <a href="tel:7218113531" className="hover:text-[#57B745] transition-colors">
                  8767056526

                    </a>
                    <span className="text-slate-300">|</span>
                    <a href="tel:9920255543" className="hover:text-[#57B745] transition-colors">
                    
                     9975864482
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-[#57B745]" />
                  </div>
                  <span className="text-slate-600 leading-relaxed mt-1 text-xs sm:text-sm">
                    Karav, Vangani (W), Ambernath, Dist: Thane - 421503
                  </span>
                </div>
              </div>
            </div>

            {/* Social links footer */}
            <div className="border-t border-gray-100 px-5 sm:px-6 py-4 bg-slate-50 flex items-center justify-between mt-auto">
              <span className="text-[11px] text-slate-500 font-bold uppercase tracking-widest">
                Connect
              </span>
              <div className="flex items-center gap-3 sm:gap-4">
                {socialLinks.map(({ href, label, hoverClass, path }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`text-slate-400 transition-colors ${hoverClass}`}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* News & Notices Card */}
        <div className="lg:col-span-2 transform transition-all duration-300 hover:-translate-y-1">
          <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] overflow-hidden flex flex-col h-full relative border border-gray-100">

            <div className="bg-[#57B745] px-5 sm:px-6 py-4 flex items-center justify-start gap-3 relative z-10">
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <BellRing className="w-5 h-5 text-white animate-pulse" />
              </div>
              <h2 className="text-white font-bold text-base tracking-wide capitalize font-sans">
                News &amp; Notices
              </h2>
            </div>

            <div className="flex-1 overflow-hidden bg-gradient-to-b from-gray-50/50 to-white">
              <div className="p-3 sm:p-4 space-y-0">
                {notices.map(({ href, text, isNew }) => (
                  <a
                    key={text}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border border-gray-100/80 rounded-xl hover:bg-[#f8fafc] transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#e8821a] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />

                    <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#57B745]/10 flex items-center justify-center group-hover:bg-[#e8821a]/20 transition-colors duration-300">
                      <BellRing className="w-4 h-4 sm:w-5 sm:h-5 text-[#57B745] group-hover:text-[#e8821a] group-hover:scale-110 transition-all duration-300" />
                    </div>

                    <div className="flex-1 transform group-hover:translate-x-1 transition-transform duration-300 flex items-center flex-wrap gap-1">
                      <span className="text-sm sm:text-base font-semibold text-gray-700 group-hover:text-[#57B745] leading-snug transition-colors duration-300">
                        {text}
                      </span>
                      {isNew && (
                        <span className="inline-flex items-center bg-gradient-to-r from-red-500 to-rose-600 text-white text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded shadow-[0_0_8px_rgba(225,29,72,0.4)] uppercase tracking-wider animate-pulse">
                          New
                        </span>
                      )}
                    </div>

                    <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#e8821a]" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}