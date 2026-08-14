import Image from "next/image";

export default function PrincipalPage() {
  return (
    <main className="min-h-screen bg-white pt-12 pb-24">

      {/* PAGE TITLE */}
      <section className="pb-8 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">

          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-3">
            Principal Desk
          </h1>

          <div className="w-12 h-1 bg-[#151b54] rounded-full" />

        </div>
      </section>


      {/* MAIN CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">

          <div className="flex flex-col lg:flex-row">


            {/* LEFT SIDE - PRINCIPAL */}
            <div className="lg:w-2/5 bg-slate-50 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col items-center relative overflow-hidden">

              {/* Decorative Background */}
              <div className="absolute top-0 left-0 w-full h-[55%] bg-[#f0f8ff] rounded-b-[50%]" />


              {/* PRINCIPAL IMAGE */}
              <div className="relative z-10 w-full max-w-[260px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white mb-8">

                <Image
                  src="/principal.jpeg"
                  alt="Principal"
                  fill
                  priority
                  className="object-cover object-top"
                />

              </div>


              {/* NAME & DESIGNATION */}
              <div className="text-center relative z-10 w-full">

                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Prof. Dr. Sudha Nayar
                </h3>

                <p className="text-[#151b54] font-semibold text-lg uppercase tracking-wider mb-1">
                  Principal
                </p>

                <p className="text-[#151b54] font-semibold text-sm uppercase tracking-wider mb-1">
                  M. Pharm., Ph.D.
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
                    It is my pleasure to welcome you to B. R. Harne School of
                    Nursing. Our institution is committed to providing quality
                    nursing education and preparing competent, compassionate
                    and responsible nursing professionals.
                  </p>


                  <p className="text-justify leading-relaxed">
                    Nursing is a noble profession that requires knowledge,
                    skills, dedication and compassion. We strive to create an
                    academic environment where students can develop their
                    professional abilities along with strong ethical values
                    and a sense of responsibility towards society.
                  </p>


                  <p className="text-justify leading-relaxed">
                    Our institution provides students with opportunities to
                    gain theoretical knowledge as well as practical clinical
                    experience. Through appropriate guidance and modern
                    teaching-learning methods, we encourage our students to
                    develop confidence, leadership qualities and professional
                    competence.
                  </p>


                  <p className="text-justify leading-relaxed">
                    We believe that education is a continuous process. Our
                    faculty members are dedicated to supporting students in
                    their academic and professional journey and preparing them
                    to serve individuals, families and communities with
                    compassion and excellence.
                  </p>


                  <p className="text-justify leading-relaxed">
                    I sincerely hope that every student will make the best use
                    of the opportunities provided by the institution and work
                    towards becoming a skilled, caring and responsible nursing
                    professional.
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
                      Prof. Dr. Sudha Nayar
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      Principal, B. R. Harne School of Nursing
                    </p>

                    <p className="text-sm text-gray-600">
                      Jai Shree Siddhivinayak Foundation
                    </p>

                    <p className="text-sm text-[#F4B400] font-bold tracking-wide uppercase mt-2">
                      Principal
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