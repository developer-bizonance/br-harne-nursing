"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Home,
  Info,
  FileText,
  User,
  Layers,
  BookOpen,
  Calendar,
  Phone,
  type LucideIcon,
} from "lucide-react";

// Shared classes for Desktop Dropdown
const dropdownItem =
  "block px-3 py-1.5 text-[13px] font-normal text-gray-700 hover:bg-[#f0f8ff] hover:text-[#12705f] transition-all duration-300";
const navLink =
  "flex items-center gap-1 px-5 py-2 text-[16px] leading-5 text-white hover:bg-[#2f3949] transition";

// Desktop close delay
const CLOSE_DELAY = 150;

// --- Discriminated union types for nav items ---
type NavSubItem = {
  label: string;
  href: string;
};

type NavLinkItem = {
  type: "link";
  label: string;
  href: string;
  icon: LucideIcon;
};

type NavDropdownItem = {
  type: "dropdown";
  label: string;
  icon: LucideIcon;
  items: NavSubItem[];
};

type NavItem = NavLinkItem | NavDropdownItem;

// Data structure for both Desktop and Mobile menus
const navItems: NavItem[] = [
  { type: "link", label: "Home", href: "/", icon: Home },
  {
    type: "dropdown",
    label: "About",
    icon: Info,
    items: [
      { label: "About College", href: "/about-college" },
      { label: "Program Outcomes", href: "/program-outcomes" },
      { label: "Aim & Objectives", href: "/aim-objective" },
      { label: "Philosophy", href: "/philosophy" },
    ],
  },
  {
    type: "dropdown",
    label: "Administration",
    icon: User,
    items: [
      { label: "President's Desk", href: "/administration/president" },
      { label: "Treasurer's Desk", href: "/administration/treasurer" },
      { label: "Principal's Desk", href: "/administration/principal" },
    ],
  },
  {
    type: "dropdown",
    label: "Departments",
    icon: Layers,
    items: [{ label: "Code of Conduct", href: "/departments/code-of-conduct" }],
  },
  {
    type: "dropdown",
    label: "Eligibility Criteria",
    icon: FileText,
    items: [
      { label: "Eligibility", href: "/eligibility-criteria/eligibility" },
      { label: "Admission Criteria", href: "/eligibility-criteria/admission-criteria" },
    ],
  },
  {
    type: "dropdown",
    label: "Courses",
    icon: BookOpen,
    items: [{ label: "Course of Instruction", href: "/courses/course-of-instruction" }],
  },
  { type: "link", label: "Events", href: "/events", icon: Calendar },
  { type: "link", label: "Contact", href: "/contact", icon: Phone },
];

// Desktop Dropdown Component
function DropdownMenu({
  menuKey,
  label,
  isOpen,
  onEnter,
  onLeave,
  onToggle,
  children,
}: {
  menuKey: string;
  label: string;
  isOpen: boolean;
  onEnter: (menu: string) => void;
  onLeave: () => void;
  onToggle: (menu: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => onEnter(menuKey)}
      onMouseLeave={onLeave}
    >
      <button
        onClick={() => onToggle(menuKey)}
        aria-expanded={isOpen}
        className={navLink}
      >
        {label}
        <ChevronDown
          size={15}
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`absolute left-0 top-full w-64 rounded-lg bg-white shadow-2xl overflow-hidden transition-all duration-200 ease-out origin-top ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 visible pointer-events-auto"
            : "opacity-0 -translate-y-2 scale-95 invisible pointer-events-none"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

// Nursing Logo (actual logo image asset)
function NursingLogo() {
  return (
    <div className="w-[72px] h-[72px] flex-shrink-0 rounded-full overflow-hidden flex items-center justify-center relative shadow-sm">
      <Image
        src="/gnm_logo.jpg"
        alt="B. R. Harne School of Nursing Logo"
        fill
        className="object-cover"
        sizes="72px"
      />
    </div>
  );
}

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // --- Desktop Logic ---
  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const handleEnter = (menu: string) => {
    clearCloseTimer();
    setOpenDropdown(menu);
  };

  const handleLeave = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      setOpenDropdown(null);
    }, CLOSE_DELAY);
  };

  const handleToggle = (menu: string) => {
    clearCloseTimer();
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  };

  // --- Mobile Logic ---
  const toggleMobileItem = (label: string) => {
    setExpandedMobileItem((prev) => (prev === label ? null : label));
  };

  // --- Click Outside & Escape key handling ---
  useEffect(() => {
    function handleOutsideClick(e: MouseEvent | TouchEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => clearCloseTimer, []);

  return (
    <nav ref={navRef} className="w-full bg-[#151b54] shadow-md relative z-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* --- MOBILE HEADER (Visible on small screens) --- */}
        <div className="flex items-center py-3 md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-white p-1"
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>
        </div>

        {/* --- DESKTOP NAV (Hidden on mobile) --- */}
        <div className="hidden md:flex items-center justify-center">
          {navItems.map((item) => {
            if (item.type === "link") {
              return (
                <Link key={item.label} href={item.href} className={navLink}>
                  {item.label}
                </Link>
              );
            }
            return (
              <DropdownMenu
                key={item.label}
                menuKey={item.label.replace(/\s+/g, "-").toLowerCase()}
                label={item.label}
                isOpen={openDropdown === item.label.replace(/\s+/g, "-").toLowerCase()}
                onEnter={handleEnter}
                onLeave={handleLeave}
                onToggle={handleToggle}
              >
                {item.items.map((subItem) => (
                  <Link key={subItem.label} href={subItem.href} className={dropdownItem}>
                    {subItem.label}
                  </Link>
                ))}
              </DropdownMenu>
            );
          })}
        </div>
      </div>

      {/* --- MOBILE SIDEBAR DRAWER --- */}
      <div
        className={`fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={`w-full max-w-[85%] sm:max-w-[400px] h-full bg-white shadow-2xl flex flex-col transition-transform duration-300 ${
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* --- Mobile Sidebar Header (With Updated Nursing Logo) --- */}
          <div className="flex items-start justify-between p-4 border-b border-gray-200 bg-white">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {/* 1. Nursing Logo (Double ring, top/bottom curved text, heart+cross, stethoscope) */}
              <NursingLogo />

              {/* 2. Vertical Orange Bar */}
              <div className="w-[3px] h-[52px] bg-[#e8821a] flex-shrink-0 rounded-sm"></div>

              {/* 3. Text Block */}
              <div className="flex flex-col flex-1 min-w-0">
                <span className="text-[#0b1d78] text-[15px] font-bold leading-tight">
                  B. R. Harne School of Nursing (GNM)
                </span>

                <span className="text-[#cc3314] text-[11px] font-semibold leading-tight mt-0.5">
                  Karav, Vangani (W), Ambernath, Dist: Thane - 421503
                </span>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1.5 text-gray-500 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-full flex-shrink-0 ml-3 transition-colors"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          {/* --- Mobile Sidebar Menu Items --- */}
          <div className="flex-1 overflow-y-auto py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isHome = item.label === "Home";

              return (
                <div key={item.label} className="border-b border-gray-50 last:border-0">
                  {item.type === "link" ? (
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-6 py-4 text-[15px] font-normal transition-colors ${
                        isHome ? "text-[#e8821a]" : "text-gray-800 hover:text-[#12705f]"
                      }`}
                    >
                      <Icon
                        size={20}
                        className={isHome ? "text-[#e8821a]" : "text-gray-500"}
                      />
                      <span className={isHome ? "font-medium" : ""}>{item.label}</span>
                    </Link>
                  ) : (
                    <div>
                      <button
                        onClick={() => toggleMobileItem(item.label)}
                        className="flex items-center justify-between w-full px-6 py-4 text-[15px] font-normal text-gray-800 hover:text-[#12705f] transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Icon size={20} className="text-gray-500" />
                          <span>{item.label}</span>
                        </div>
                        <ChevronDown
                          size={18}
                          className={`text-gray-400 transition-transform duration-300 ${
                            expandedMobileItem === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Mobile Accordion Sub-items */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          expandedMobileItem === item.label ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="bg-gray-50/60 px-14 py-2">
                          {item.items.map((subItem) => (
                            <Link
                              key={subItem.label}
                              href={subItem.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block py-2.5 text-[14px] text-gray-600 hover:text-[#12705f] transition-colors"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}