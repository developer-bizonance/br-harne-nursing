export default function AdmissionCriteriaPage() {
  const admissionCriteria = [
    {
      number: 1,
      text: (
        <>
          <strong>10+2 with English</strong> and must have obtained a minimum
          of <strong>40%</strong> at the qualifying examination and English
          individually for any recognized board. Candidates are also eligible
          from State Open School recognized by State Government and National
          Institute of Open School (NIOS) recognized by Central Government.
          However, <strong>Science is preferable.</strong>
        </>
      ),
    },
    {
      number: 2,
      text: (
        <>
          <strong>10+2 with English</strong> having <strong>40%</strong> of
          marks in vocational ANM course from the school recognized by Indian
          Nursing Council.
        </>
      ),
    },
    {
      number: 3,
      text: (
        <>
          <strong>10+2 with English</strong> having <strong>40%</strong> of
          marks in Vocational Stream - Health Care Science from a recognized
          CBSE board/Centre.
        </>
      ),
    },
    {
      number: 4,
      text: (
        <>
          <strong>Registered ANM</strong> with pass mark.
        </>
      ),
    },
  ];

  return (
    <main className="bg-white min-h-screen">

      {/* PAGE HEADER */}
      <section className="bg-white py-6 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-1 sm:py-3">

          <h1 className="flex items-center gap-3 sm:gap-4 text-2xl sm:text-3xl font-bold text-[#263238]">
            <span className="w-[4px] sm:w-[5px] h-7 sm:h-10 bg-[#151b54] rounded-full shrink-0" />

            Admission Criteria
          </h1>

        </div>
      </section>


      {/* MAIN CONTENT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pb-10 sm:pb-16">

        {/* MAIN CARD */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

          {/* CARD HEADER */}
          <div className="bg-[#f0f8ff] px-4 sm:px-6 md:px-8 py-3 sm:py-3">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#263238]">
              G. N. M. Admission Criteria
            </h2>
          </div>


          {/* CARD CONTENT */}
          <div className="p-4 sm:p-6 md:p-8">

            {/* INTRODUCTION */}
            <div className="mb-5 sm:mb-7">

              <h3 className="text-base sm:text-xl font-bold text-[#364152] mb-3 sm:mb-4 flex items-center gap-2 sm:gap-3">

                <span className="w-1 h-5 sm:h-7 bg-[#151b54] rounded-full flex-shrink-0" />

                Minimum Education Eligibility

              </h3>

              <p className="text-gray-600 leading-7 sm:leading-8 text-sm sm:text-[15px]">
                Minimum education eligibility criteria for admission to GNM:
              </p>

            </div>


            {/* ADMISSION CRITERIA LIST */}
            <div className="space-y-3 sm:space-y-4">

              {admissionCriteria.map((item) => (
                <div
                  key={item.number}
                  className="flex gap-3 sm:gap-4 p-3 sm:p-4 md:p-5 rounded-lg bg-[#f7faf9] border border-[#e2efec] hover:shadow-sm transition"
                >

                  {/* NUMBER */}
                  <div className="shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#151b54] text-white flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5">
                    {item.number}
                  </div>


                  {/* TEXT */}
                  <p className="text-gray-600 leading-6 sm:leading-7 text-sm sm:text-[15px]">
                    {item.text}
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