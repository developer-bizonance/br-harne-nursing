export default function PhilosophyPage() {
  const philosophyPoints = [
    "The basic course in nursing is a formal educational preparation which should be based on sound educational principles as the foundation on which the practice of nursing is built, and on which further education depends.",

    "Nursing is a profession, which is influenced by advances in services and technology. So, nurses need to evaluate the curriculum periodically and make the required changes, both in theory and practice.",

    "The nature of nursing is such that a substantial portion of the student's learning is acquired in the clinical area with the provision of appropriate clinical facilities and clinical guidance. Periodical evaluation is the responsibility of the staff.",

    "Persons drawn to nursing have concern for others' welfare, a belief in personal efficiency and a desire to actively engage in life activities.",

    "Professional and non-professional personnel who are organized into self-directed team work can best provide high quality of nursing care.",

    "When jobs for nursing personnel are designed, the leader needs to ensure employees autonomy, quality patient care, patient satisfaction, employee satisfaction, and self actualization.",

    "Nursing leader has a responsibility in helping the student develop pride in the profession and in guiding her/him with respect to the future in nursing by demonstrating a high standard of professional behavior.",
  ];

  return (
    <main className="min-h-screen bg-white">

      {/* Page Header */}
      <section className="bg-white py-6 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
          <h1 className="flex items-center gap-3 sm:gap-4 text-2xl sm:text-3xl font-bold text-[#263238]">
            <span className="w-1 h-6 sm:h-7 bg-[#151b54] rounded-full flex-shrink-0" />
            Philosophy
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pb-8 sm:pb-12">

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

          {/* Section Header */}
          <div className="bg-[#f0f8ff] px-4 sm:px-6 md:px-8 py-3 sm:py-2">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#263238]">
              Philosophy
            </h2>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6 md:p-8">

            {/* Introduction */}
            <div className="mb-5 sm:mb-7">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-[#364152] mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">
                <span className="w-1 h-5 sm:h-7 bg-[#151b54] rounded-full flex-shrink-0" />
                The faculty of the nursing institution believes that:
              </h3>
            </div>

            {/* Philosophy Points */}
            <div className="space-y-3 sm:space-y-4">

              {philosophyPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg bg-[#f7faf9] border border-[#e2efec] hover:shadow-sm transition"
                >

                  {/* Number */}
                  <div className="shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#151b54] text-white flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5 sm:mt-0">
                    {index + 1}
                  </div>

                  {/* Text */}
                  <p className="text-gray-600 leading-6 sm:leading-7 text-[14px] sm:text-[15px]">
                    {point}
                  </p>

                </div>
              ))}

            </div>

          </div>
        </div>

      </section>

    </main>
  );
}