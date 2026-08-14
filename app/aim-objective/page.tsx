export default function AimObjectivesPage() {
  const aims = [
    "Prepare nurses with a sound educational program in nursing to enable them to function as efficient members of the health team.",
    "Help Nurses develop an ability to co-operate and co-ordinate with members of the health team in the prevention of disease, promotion of health and rehabilitation of the sick.",
    "Serve as a base for further professional education and specialization in nursing.",
  ];

  const objectives = [
    "Assess the nursing need clients from birth to death.",
    "Plan and carry out appropriate action to meet nursing needs.",
    "Apply problem solving techniques in nursing practice.",
    "Apply knowledge from the humanities, biological and behavioral sciences in functioning as a nurse.",
    "Demonstrate use of ethical values in their personal and professional life.",
    "Recognize the need for continuing education for professional development.",
    "Demonstrate basic skills in teaching patients and giving nursing care to them.",
    "Demonstrate interest in continued learning for personal and professional advancement.",
  ];

  return (
    <main className="min-h-screen bg-white">

      {/* Page Header */}
      <section className="bg-white py-10">
        <div className="max-w-6xl mx-auto px-8 md:px-8">

          <h1 className="flex items-center gap-4 text-3xl md:text-3xl font-bold text-[#263238]">
            <span className="w-1 h-7 bg-[#151b54] rounded-full" />
            Aim & Objectives
          </h1>

        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-8 md:px-8">

        {/* AIM SECTION */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-10">

          {/* AIM HEADER */}
          <div className="bg-[#f0f8ff] px-6 md:px-8 py-2">
            <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
              Aim
            </h2>
          </div>

          <div className="p-6 md:p-8">

            <div className="space-y-4">

              {aims.map((aim, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-lg bg-[#f7faf9] border border-[#e2efec] hover:shadow-sm transition"
                >

                  {/* NUMBER */}
                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>

                  {/* TEXT */}
                  <p className="text-gray-600 leading-7 text-[15px]">
                    {aim}
                  </p>

                </div>
              ))}

            </div>

          </div>
        </div>


        {/* OBJECTIVES SECTION */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">

          {/* OBJECTIVES HEADER */}
          <div className="bg-[#f0f8ff] px-6 md:px-8 py-2">
            <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
              Objectives
            </h2>
          </div>

          <div className="p-6 md:p-8">

            <div className="space-y-4">

              {objectives.map((objective, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-lg bg-[#f7faf9] border border-[#e2efec] hover:shadow-sm transition"
                >

                  {/* NUMBER */}
                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>

                  {/* TEXT */}
                  <p className="text-gray-600 leading-7 text-[15px]">
                    {objective}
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