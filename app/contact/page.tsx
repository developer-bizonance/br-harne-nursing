import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <main className=" bg-[#f8fafc] ">

      {/* PAGE TITLE */}
      <section className="pt-10 pb-6 mb-4">
        <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-12 text-left">

          <div className="flex items-center gap-4">

            <div className="w-1.5 h-9 md:h-10 bg-[#151b54] rounded-full" />

            <h1 className="text-3xl md:text-3xl font-bold text-[#263238]">
              Contact Us
            </h1>

          </div>

        </div>
      </section>


      {/* CONTACT SECTION */}
      <section className="bg-[#f8fafc] pt-4 pb-0.5">

        <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-12">


          {/* CONTACT CARDS */}
          <div className="grid md:grid-cols-3 gap-6 mb-14">


            {/* ADDRESS CARD */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col items-center text-center group">

              {/* ICON */}
              <div className="w-14 h-14 rounded-full bg-[#f0f8ff] text-[#263238] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">

                <MapPin
                  size={25}
                  strokeWidth={2}
                />

              </div>

              {/* TITLE */}
              <h3 className="font-bold text-[#263238] text-lg mb-2">
                Our Address
              </h3>

              {/* ADDRESS */}
              <p className="text-gray-600 text-sm leading-6">
                Karav, Vangani (W), Ambernath, Dist: Thane - 421503
                </p>     
              

            </div>


            {/* PHONE CARD */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col items-center text-center group">

              {/* ICON */}
              <div className="w-14 h-14 rounded-full bg-[#f0f8ff] text-[#151b54] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">

                <Phone
                  size={25}
                  strokeWidth={2}
                />

              </div>

              {/* TITLE */}
              <h3 className="font-bold text-[#263238] text-lg mb-2">
                Call Us
              </h3>

              {/* PHONE NUMBERS */}
              <div className="text-gray-600 text-sm leading-6">

                <a
                  href="tel:+918767056526"
                  className="block hover:text-[#151b54] transition-colors"
                >
                  +91 8767056526
                </a>

                <a
                  href="tel:+919975864482"
                  className="block hover:text-[#151b54] transition-colors"
                >
                  +91 9975864482
                </a>

              </div>

            </div>


            {/* EMAIL CARD */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col items-center text-center group">

              {/* ICON */}
              <div className="w-14 h-14 rounded-full bg-[#f0f8ff] text-[#151b54] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">

                <Mail
                  size={25}
                  strokeWidth={2}
                />

              </div>

              {/* TITLE */}
              <h3 className="font-bold text-[#263238] text-lg mb-2">
                Email Us
              </h3>

              {/* EMAIL */}
              <a
                href="mailto:brharnenursing@gmail.com"
                className="text-gray-600 hover:text-[#151b54] transition-colors text-sm break-all"
              >
                brharnenursing@gmail.com
              </a>

            </div>

          </div>


          {/* MAP */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">

            <div className="relative h-[450px] md:h-[500px] w-full bg-gray-100">

              <iframe
                src="https://www.google.com/maps?q=B.R.%20Harne%20School%20of%20Nursing%20Karav%20Vangani%20Thane%20Maharashtra&output=embed"
                width="100%"
                height="100%"
                allowFullScreen
                loading="lazy"
                title="B. R. Harne School of Nursing Location"
                className="absolute inset-0 border-0"
              />

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}