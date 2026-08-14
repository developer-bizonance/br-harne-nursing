export default function TreasurerPage() {
  return (
    <main className="flex-1 pt-12 pb-24 bg-white">

      {/* PAGE TITLE */}
      <section className="pb-8 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">

          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
            Treasurer Desk
          </h1>

          <div className="w-12 h-1 bg-[#151b54] rounded-full" />

        </div>
      </section>


      {/* MAIN CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">

          <div className="flex flex-col lg:flex-row">


            {/* LEFT SIDE - TREASURER */}
            <div className="lg:w-2/5 bg-slate-50 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col items-center relative overflow-hidden">

              {/* Decorative Background */}
              <div className="absolute top-0 left-0 w-full h-[55%] bg-[#f0f8ff] rounded-b-[50%]" />


              {/* TREASURER IMAGE */}
              <div className="relative z-10 w-full max-w-[260px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white mb-8">

                <img
                  src="/treasurer.png"
                  alt="Mr. Rushikesh M. Harne"
                  className="object-cover object-top w-full h-full"
                />

              </div>


              {/* NAME & DESIGNATION */}
              <div className="text-center relative z-10 w-full">

                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Mr. Rushikesh M. Harne
                </h3>

                <p className="text-[#151b54] font-semibold text-lg uppercase tracking-wider mb-1">
                  Treasurer
                </p>

                <p className="text-[#151b54] font-semibold text-sm uppercase tracking-wider mb-6">
                  Jai Shree Siddhivinayak Foundation
                </p>

              </div>

            </div>


            {/* RIGHT SIDE - MESSAGE */}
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


              <div className="relative z-10">

                {/* MESSAGE TITLE */}
                <h2 className="text-2xl font-bold text-gray-900 mb-8">
                  Dear Students,
                </h2>


                {/* MESSAGE */}
                <div className="space-y-6 text-gray-600 text-lg">

                  <p className="text-justify leading-relaxed">
                    Having been haunted by the socioeconomic &amp; ethical
                    transformation of our country, the foundation stone of
                    the educational complex of B.R. Harne Educational Campus
                    under the canopy of Jai Shree Siddhivinayak Foundation
                    was laid in the year 2007. It is growing year by year.
                  </p>


                  <p className="text-justify leading-relaxed">
                    The mission of establishing the educational campus is to
                    impart quality education by including innovative courses
                    &amp; creating a learner-friendly environment. I believe
                    that the students completing various courses will not only
                    have ample job opportunities in India and abroad but can
                    also look forward to becoming entrepreneurs &amp;
                    researchers.
                  </p>


                  <p className="text-justify leading-relaxed">
                    I extend a hearty &amp; warm welcome to you at B. R. Harne
                    School of Nursing, which will definitely shape your mind
                    &amp; character. Wish you All the Best for your future
                    prospects.
                  </p>

                </div>


                {/* WELCOME MESSAGE */}
                <div className="mt-12 mb-8 text-lg font-bold text-[#151b54]">
                  All the Best &amp; Welcome!
                </div>


                {/* SIGNATURE */}
                <div className="pt-8 border-t border-gray-100">

                  <div className="text-left">

                    <p className="font-bold text-gray-900 text-lg">
                      Mr. Rushikesh M. Harne
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      Hon. Treasurer, Jai Shree Siddhivinayak
                    </p>

                    <p className="text-sm text-gray-600">
                      Foundation, Dombivali (West), Thane
                    </p>

                    <p className="text-sm text-[#F4B400] font-bold tracking-wide uppercase mt-2">
                      Treasurer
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