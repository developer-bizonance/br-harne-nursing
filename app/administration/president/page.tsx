export default function PresidentPage() {
  return (
    <main className="flex-1 pt-12 pb-24 bg-white">

      {/* PAGE TITLE */}
      <section className="pb-8 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">

          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
            President Desk
          </h1>

          <div className="w-12 h-1 bg-[#151b54] rounded-full" />

        </div>
      </section>


      {/* MAIN CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">

          <div className="flex flex-col lg:flex-row">


            {/* ================= LEFT SIDE ================= */}
            <div className="lg:w-2/5 bg-slate-50 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col items-center relative overflow-hidden">

              {/* Decorative Background */}
              <div className="absolute top-0 left-0 w-full h-[55%] bg-[#f0f8ff] rounded-b-[50%]" />


              {/* PRESIDENT IMAGE */}
              <div className="relative z-10 w-full max-w-[260px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white mb-8">

                <img
                  src="/president.jpg"
                  alt="President of B.R. Harne School of Nursing"
                  className="object-cover object-top w-full h-full"
                />

              </div>


              {/* NAME */}
              <div className="text-center relative z-10 w-full">

                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Mr. Mangesh B. Harne
                </h3>

                <p className="text-[#151b54] font-semibold text-lg uppercase tracking-wider mb-1">
                  President
                </p>

                <p className="text-[#151b54] font-semibold text-sm uppercase tracking-wider mb-6">
                  Jai Shree Siddhivinayak Foundation
                </p>

              </div>

            </div>


            {/* ================= RIGHT SIDE ================= */}
            <div className="lg:w-3/5 p-8 md:p-14 relative flex flex-col justify-center">

              {/* Decorative Quote */}
              <div className="absolute top-10 right-12 text-gray-50 opacity-80 pointer-events-none">

                <svg
                  className="w-40 h-40 transform -scale-x-100"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

              </div>


              {/* MESSAGE */}
              <div className="relative z-10">

                <h2 className="text-2xl font-bold text-gray-900 mb-8">
                  Dear Students,
                </h2>


                <div className="space-y-6 text-gray-600 text-lg">

                  <p className="text-justify leading-relaxed">
                    Jai Shree Siddhivinayak Foundation was established with
                    the social commitment of providing professional,
                    competitive and industry-relevant education to the
                    younger generation of rural and urban areas.
                  </p>


                  <p className="text-justify leading-relaxed">
                    Education plays an important role in developing
                    responsible and competent professionals. Our institution
                    believes in combining quality education with modern
                    teaching methods, technology and practical learning
                    experiences.
                  </p>


                  <p className="text-justify leading-relaxed">
                    At B. R. Harne School of Nursing, we are committed to
                    providing students with a supportive academic environment,
                    appropriate clinical exposure and opportunities for
                    professional development.
                  </p>


                  <p className="text-justify leading-relaxed">
                    Nursing is a noble profession that requires knowledge,
                    compassion, discipline and dedication. I believe that our
                    students will develop the confidence and professional
                    skills required to serve individuals, families and
                    communities with care and responsibility.
                  </p>

                </div>


                {/* WELCOME */}
                <div className="mt-12 mb-8 text-lg font-bold text-[#151b54]">
                  All the Best &amp; Welcome!
                </div>


                {/* SIGNATURE */}
                <div className="pt-8 border-t border-gray-100">

                  <div className="text-left">

                    <p className="font-bold text-gray-900 text-lg">
                      Mr. Mangesh B. Harne
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      Hon. President, Jai Shree Siddhivinayak Foundation
                    </p>

                    <p className="text-sm text-gray-600">
                      Dombivali (West), Thane
                    </p>

                    <p className="text-sm text-[#F4B400] font-bold tracking-wide uppercase mt-2">
                      President
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}