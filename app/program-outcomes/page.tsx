export default function ProgramOutcomesPage() {
  const gnmOutcomes = [
    "Demonstrate competency in the skills and techniques of nursing based on concepts and principles.",
    "Assess the health status, identify and prioritize the nursing needs, plan, implement and evaluate care of the patients in the hospital and community.",
    "Assume leadership roles as first level managers in nursing services and nursing education.",
    "Recognize the need for continued learning for personal and professional enhancement.",
    "Update oneself with the latest technology, trends and issues in health care.",
    "Conduct need based research studies in the hospital / community and utilize the research findings to improve the quality of nursing care.",
    "Practice within the framework of the code of ethics and professional conduct and ensure acceptable standards of practice.",
    "Collaborate with the other members of the health care team in reaching realistic health goals.",
    "Communicate effectively with the members of the health care team and develop good interpersonal skills for team work.",
  ];

  const postBasicOutcomes = [
    "Assess health status, identify nursing needs, plan, implement and evaluate nursing care for patients that contribute to health of individuals, families and communities.",
    "Demonstrate competency in techniques of nursing based on concepts and principles from selected areas of nursing, physical, biological and behavioral sciences.",
    "Participate as members of health team in the promotive, preventive, curative and restorative health care delivery system of the country.",
    "Demonstrate skills in communication and interpersonal relationship.",
    "Demonstrate leadership qualities and decision making abilities in various situations.",
    "Demonstrate skills in teaching to individuals and groups in community health settings.",
    "Demonstrate managerial skills in community health settings.",
    "Practice ethical values in their personal and professional life.",
    "Participate in research activities and utilize research findings in improving nursing practice.",
  ];

  return (
    <main className="min-h-screen bg-white">

      {/* ================= PAGE TITLE ================= */}
      <section className="pt-6 sm:pt-8 md:pt-10 pb-4 sm:pb-6 mb-2 sm:mb-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12">

          <div className="flex items-center gap-3 sm:gap-4">

            <div className="w-1 h-6 sm:h-8 md:h-10 bg-[#151b54] rounded-full flex-shrink-0" />

            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900">
              Program Outcomes
            </h1>

          </div>

        </div>
      </section>


      {/* ================= MAIN CONTENT ================= */}
      <section className="pb-10 sm:pb-12 md:pb-16">

        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12">


          {/* ================= GNM ================= */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6 sm:mb-8">

            {/* SECTION TITLE */}
            <div className="bg-[#f0f8ff] px-4 sm:px-6 md:px-8 py-4 sm:py-5 border-l-4 border-[#151b54]">

              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#151b54]">
                General Nursing Midwifery (G.N.M)
              </h2>

            </div>


            <div className="p-4 sm:p-6 md:p-8">


              {/* PROGRAM OUTCOME */}
              <div className="mb-6 sm:mb-9">

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">

                  <span className="w-1 h-5 sm:h-6 md:h-7 bg-[#151b54] rounded-full flex-shrink-0" />

                  Program Outcome

                </h3>

                <p className="text-gray-600 text-sm sm:text-[15px] md:text-base leading-6 sm:leading-7">
                  To impart quality nursing education and prepare competent,
                  caring and compassionate nursing professionals who will
                  adhere to the code of ethics and professional conduct while
                  fulfilling their personal, social and professional
                  obligations in the course of their practice.
                </p>

              </div>


              {/* PROGRAM SPECIFIC OUTCOMES */}
              <div>

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">

                  <span className="w-1 h-5 sm:h-6 md:h-7 bg-[#151b54] rounded-full flex-shrink-0" />

                  Program Specific Outcomes

                </h3>


                <p className="text-gray-500 text-xs sm:text-sm md:text-base mb-4 sm:mb-6">
                  On completion of G.N.M Nursing degree programme, the
                  graduates will be able to:
                </p>


                {/* OUTCOME LIST */}
                <div className="space-y-2 sm:space-y-3">

                  {gnmOutcomes.map((outcome, index) => (

                    <div
                      key={index}
                      className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-[#f8fafc] border border-gray-100 hover:border-[#dce5f5] hover:shadow-sm transition-all duration-200"
                    >

                      <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-7 rounded-full bg-[#151b54] text-white flex items-center justify-center text-[10px] sm:text-xs font-bold mt-0.5 sm:mt-0.5">
                        {index + 1}
                      </div>

                      <p className="text-gray-600 text-sm sm:text-[15px] md:text-base leading-6 sm:leading-7">
                        {outcome}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </section>


          {/* ================= POST BASIC GNM ================= */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            {/* SECTION TITLE */}
            <div className="bg-[#f0f8ff] px-4 sm:px-6 md:px-8 py-4 sm:py-5 border-l-4 border-[#151b54]">

              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#151b54]">
                Post Basic G.N.M
              </h2>

            </div>


            <div className="p-4 sm:p-6 md:p-8">


              {/* PROGRAM OUTCOME */}
              <div className="mb-6 sm:mb-9">

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">

                  <span className="w-1 h-5 sm:h-6 md:h-7 bg-[#151b54] rounded-full flex-shrink-0" />

                  Program Outcome

                </h3>


                <p className="text-gray-600 text-sm sm:text-[15px] md:text-base leading-6 sm:leading-7">
                  To upgrade the diploma nurses to assume responsibility as
                  professional, competent nurses and midwives at basic level
                  in providing promotive, preventive, curative and
                  rehabilitative services. To enable them to make independent
                  decisions in nursing situations, protect the rights of and
                  facilitate individuals and groups in pursuit of health,
                  function in the hospital, community nursing services and
                  conduct research studies in the areas of nursing practice.
                  They are also expected to assume the role of teacher,
                  supervisor, manager in the clinical/public health setting.
                </p>

              </div>


              {/* PROGRAM SPECIFIC OUTCOME */}
              <div>

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">

                  <span className="w-1 h-5 sm:h-6 md:h-7 bg-[#151b54] rounded-full flex-shrink-0" />

                  Program Specific Outcome

                </h3>


                <p className="text-gray-500 text-xs sm:text-sm md:text-base mb-4 sm:mb-6">
                  On the completion of post basic GNM degree program the
                  graduates will be able to:
                </p>


                {/* OUTCOME LIST */}
                <div className="space-y-2 sm:space-y-3">

                  {postBasicOutcomes.map((outcome, index) => (

                    <div
                      key={index}
                      className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-[#f8fafc] border border-gray-100 hover:border-[#dce5f5] hover:shadow-sm transition-all duration-200"
                    >

                      <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-7 rounded-full bg-[#151b54] text-white flex items-center justify-center text-[10px] sm:text-xs font-bold mt-0.5 sm:mt-0.5">
                        {index + 1}
                      </div>

                      <p className="text-gray-600 text-sm sm:text-[15px] md:text-base leading-6 sm:leading-7">
                        {outcome}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </section>


        </div>

      </section>

    </main>
  );
}