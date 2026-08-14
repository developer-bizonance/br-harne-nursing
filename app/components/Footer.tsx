import Link from "next/link";
import Image from "next/image";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About College", href: "/about-college" },
  { label: "Eligibility Criteria", href: "/eligibility-criteria/eligibility" },
  { label: "Courses", href: "/courses/course-of-instruction" },
  { label: "Contact", href: "/contact" },
];

const usefulLinks: FooterLink[] = [
  { label: "PCI", href: "https://www.pci.nic.in/", external: true },
  { label: "DTE", href: "https://www.dtemaharashtra.gov.in/", external: true },
  { label: "University of Mumbai", href: "https://mu.ac.in/", external: true },
  { label: "MSBTE", href: "https://msbte.org.in/", external: true },
  { label: "NAAC", href: "http://www.naac.gov.in/index.php/en/", external: true },
  { label: "NBA", href: "https://www.nbaind.org/", external: true },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/brharnecollegeofpharmacy",
    hoverClass: "hover:bg-pink-600",
    icon: (
      <svg
        stroke="currentColor"
        fill="none"
        strokeWidth={2}
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
        height={16}
        width={16}
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/brhcop/",
    hoverClass: "hover:bg-blue-600",
    icon: (
      <svg
        stroke="currentColor"
        fill="none"
        strokeWidth={2}
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
        height={16}
        width={16}
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Google",
    href: "https://www.google.com/search?q=B.+R.+Harne+College+Of+Pharmacy",
    hoverClass: "hover:bg-red-600",
    icon: (
      <svg
        stroke="currentColor"
        fill="none"
        strokeWidth={2}
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
        height={16}
        width={16}
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/b-r-harne-college-of-pharmacy-536127325",
    hoverClass: "hover:bg-blue-500",
    icon: (
      <svg
        stroke="currentColor"
        fill="none"
        strokeWidth={2}
        viewBox="0 0 24 24"
        strokeLinecap="round"
        strokeLinejoin="round"
        height={16}
        width={16}
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

function ChevronLink({ label, href, external }: FooterLink) {
  const className =
    "text-sm text-gray-600 hover:text-[#f4b400] hover:translate-x-1 inline-flex items-center gap-2 transition-all";
  const content = (
    <>
      <span className="text-[#12705f] font-bold text-lg leading-none">
        &rsaquo;
      </span>
      {label}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}

export default function Footer() {
  return (
    
    <footer className=" bg-white text-gray-800 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-8 lg:px-12 xl:px-22">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-8">
          {/* Logo + Socials */}
          <div className="flex flex-col items-start space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/footer logo.jpg"
                alt="B.R. Harne College of Pharmacy"
                width={110}
                height={110}
                className="object-contain"
              />
            </Link>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:text-white transition-all shadow-sm ${social.hoverClass}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 font-bold text-base mb-6 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <ChevronLink {...link} />
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-gray-900 font-bold text-base mb-6 uppercase tracking-wider">
              Useful Links
            </h4>
            <ul className="space-y-3">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  <ChevronLink {...link} />
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-gray-900 font-bold text-base mb-6 uppercase tracking-wider">
              Contact Us
            </h4>
            <div className="space-y-5 text-sm text-gray-600">
              <div className="flex items-start gap-3 group">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 flex-shrink-0 text-[#12705f] group-hover:text-[#f4b400] transition-colors"
                  height={18}
                  width={18}
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="leading-relaxed">
                  Karav, Vangani (W), Ambernath, Dist: Thane - 421503
                </span>
              </div>

              <div className="flex items-start gap-3 group">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 flex-shrink-0 text-[#12705f] group-hover:text-[#f4b400] transition-colors"
                  height={18}
                  width={18}
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:8767056526 "
                    className="hover:text-[#f4b400] transition-colors"
                  >
                    8767056526 
                  </a>
                  <a
                    href="tel:9920255543"
                    className="hover:text-[#f4b400] transition-colors"
                  >
                     9975864482
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <svg
                  stroke="currentColor"
                  fill="none"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 flex-shrink-0 text-[#12705f] group-hover:text-[#f4b400] transition-colors"
                  height={18}
                  width={18}
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a
                  href="mailto:brharnepharmacy@gmail.com"
                  className="hover:text-[#f4b400] transition-colors break-all"
                >
                  brharnenursing@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-gray-300 bg-white">
          <div className="max-w-7xl mx-auto px-8 lg:px-12 xl:px-22 pt-4 pb-0">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <p className="text-orange-700 text-sm text-center">
                B. R. Harne School of Nursing (GNM) Karav-Vangani. &copy; 2026. All
                Rights Reserved
              </p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-gray-600 text-sm">Developed by</span>
                <a
                  href="https://bizonance.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/image.png"
                    alt="Bizonance"
                    width={95}
                    height={28}
                    className="hover:opacity-80 transition"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>

  );
}