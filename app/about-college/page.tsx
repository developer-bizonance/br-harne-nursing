import Image from "next/image";
import { Eye, Target, Shield, UserCheck, Heart, Users, Zap, Star, Scale } from "lucide-react";

const coreValues = [
  {
    icon: Shield,
    title: "Integrity",
    description: "Honesty, fairness and transparency in our conduct and transaction.",
  },
  {
    icon: UserCheck,
    title: "Trust",
    description: "Faith and belief in each other.",
  },
  {
    icon: Heart,
    title: "Care",
    description: "Being concerned about the well being of all employees and students.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Excellence through teamwork.",
  },
  {
    icon: Zap,
    title: "Agility",
    description: "Speedy, responsive and proactive, achieved through empowering employees.",
  },
  {
    icon: Users,
    title: "Respect",
    description: "Treat all stakeholders with respect and dignity.",
  },
  {
    icon: Star,
    title: "Excellence",
    description: "Bettering standards continuously, with passion and pride.",
  },
  {
    icon: Scale,
    title: "Equity",
    description: "Believes in gender equity.",
  },
];

export default function AboutCollegePage() {
  return (
    <div className="bg-slate-50 flex flex-col pt-8 sm:pt-12 pb-8 sm:pb-10">

      {/* Page Title */}
      <div className="pb-4 sm:pb-6 mb-3 sm:mb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 text-left">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-4 sm:mb-6">
            About college
          </h1>
          <div className="w-16 sm:w-20 h-1 bg-[#151b54] rounded-full" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">

        {/* About Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8 sm:mb-12">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="p-4 sm:p-6 md:p-8 flex flex-col justify-start">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#151b54] mb-4 sm:mb-6">
                About B. R. Harne School of Nursing (GNM)
              </h2>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg text-justify">
                Jai Shri Siddhivinayak Foundation was established in 2007 by Hon&apos;ble Sri. Mangeshji Harne, with the motive to propagate and spread education in the downtrodden, rural masses of the Western region of the state of Maharashtra. Education enables an individual to be independent, and self-sufficient financially besides raising productivity for Society. The Campus is spread over 33 Acres of land away from the hustle, and bustle of busy city traffic, in the peaceful area of Vangani near the banks of Ulhas river. A spacious, well- planned, well-lit, well-ventilated building surrounded by the lush green campus is many neighbors&apos; envy. B. R. Harne School of Nursing is established in 2022 with approvals from MSBNPE, of Mumbai &amp; Maharashtra Nursing Council. The college has well-equipped laboratories, spacious classrooms, a gym and games area, highly qualified faculties, medical emergency facility, transport facility, and all required facilities for the benefit of students.
              </p>
            </div>
            <div className="relative min-h-[150px] sm:min-h-[200px] md:min-h-[300px] w-full">
              <Image
                src="/about images.jpg"
                alt="B. R. Harne College Campus"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16">

          <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#57B745] rounded-lg flex items-center justify-center mb-3 sm:mb-5 text-white">
                <Eye className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg text-justify">
                &quot;To prepare nurses who will work in the hospital and community with dedication, devotion, compassion and kindness. To develop a Centre for Excellence in nursing which will provide Quality educational programs which are evidence based and encourages innovations to improve patient care. Every student nurse who passes out from this institute will be an epitome of nursing with adequate scientific knowledge and will be able to work at primary, secondary and tertiary levels of care within the country and abroad. Develop a research cell where the ongoing researches will help to improve patient care and nursing education&quot;.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200">
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#e8821a] rounded-lg flex items-center justify-center mb-3 sm:mb-5 text-white">
                <Target className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg text-justify">
                &quot;The mission of College of Nursing is to provide Accessible, Affordable High Quality Education to diverse students for the development of nurse practitioners at all entries of practice. The mission will be accomplished through: Innovative Programs That Reflect The Needs And Current Trends In Health Care Of Neighbouring Communities And The Wider Geographic Regions. Provision Of The State Of The Art Health Care And Serve As A Resource For The Surrounding And Global Communities. Research That Advances The Scientific And Theoretical Foundations Of Nursing&quot;
              </p>
            </div>
          </div>

        </div>

        {/* Core Values */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 md:p-8">
          <div className="text-left mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Our Core Values
            </h2>
            <div className="w-12 sm:w-16 h-1 bg-[#151b54] rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {coreValues.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl bg-[#ecfdf5] shadow-sm hover:shadow-md border border-transparent hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 sm:mb-4">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#57B745]" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{title}</h4>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}