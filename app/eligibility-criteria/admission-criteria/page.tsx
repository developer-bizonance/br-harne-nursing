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
      <section className="bg-white py-10">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-3">

          <h1 className="flex items-center gap-4 text-3xl md:text-3xl font-bold text-[#263238]">
            <span className="w-[5px] h-10 bg-[#151b54] rounded-full shrink-0"></span>

            Admission Criteria
          </h1>

        </div>
      </section>


      {/* MAIN CONTENT */}
      <section className="max-w-6xl mx-auto px-8 md:px-8 pb-16">

        {/* MAIN CARD */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

          {/* CARD HEADER */}
          <div className="bg-[#f0f8ff] px-6 md:px-8 py-3">
            <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
              G. N. M. Admission Criteria
            </h2>
          </div>


          {/* CARD CONTENT */}
          <div className="p-6 md:p-8">

            {/* INTRODUCTION */}
            <div className="mb-7">

              <h3 className="text-xl font-bold text-[#364152] mb-4 flex items-center gap-3">

                <span className="w-1 h-7 bg-[#151b54] rounded-full"></span>

                Minimum Education Eligibility

              </h3>

              <p className="text-gray-600 leading-8 text-[15px]">
                Minimum education eligibility criteria for admission to GNM:
              </p>

            </div>


            {/* ADMISSION CRITERIA LIST */}
            <div className="space-y-4">

              {admissionCriteria.map((item) => (
                <div
                  key={item.number}
                  className="flex gap-4 p-4 md:p-5 rounded-lg bg-[#f7faf9] border border-[#e2efec] hover:shadow-sm transition"
                >

                  {/* NUMBER */}
                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white flex items-center justify-center text-sm font-bold">
                    {item.number}
                  </div>


                  {/* TEXT */}
                  <p className="text-gray-600 leading-7 text-[15px]">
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