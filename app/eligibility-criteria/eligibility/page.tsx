export default function EligibilityCriteriaPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* ================= PAGE TITLE ================= */}
      <section className="pt-10 pb-6 mb-4">
        <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-12">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-9 md:h-10 bg-[#151b54] rounded-full" />

            <h1 className="text-2xl md:text-3xl font-semibold text-[#263238]">
              Eligibility Criteria
            </h1>
          </div>
        </div>
      </section>


      {/* ================= MAIN CONTENT ================= */}
      <section className="bg-white pb-16">
        <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-12 space-y-8">


          {/* ================= EXAMINATION GUIDELINES ================= */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            {/* Section Header */}
            <div className="bg-[#f0f8ff] px-6 md:px-8 py-3 border-l-4 border-[#151b54]">
              <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
                Examination Guidelines
              </h2>
            </div>

            <div className="px-6 md:px-8 py-7">

              <div className="space-y-4 text-gray-600 text-[15px] md:text-base leading-7">

                <p>
                  Shall have one regular examination followed by supplementary
                  examination in a year.
                </p>

                <p>
                  If a candidate fails, they can be promoted to the next year.
                </p>

                <p>
                  A candidate can take any number of attempts with a condition
                  that the maximum period allowed is 6 years. However, all
                  previous papers need to be cleared before appearing in the
                  final examination.
                </p>

                <p>
                  No institution shall submit student average internal marks
                  more than 75%, i.e., if 40 students are admitted in a course,
                  then the average score of the 40 students shall not exceed
                  75%. Example of 5 students: A=25, B=20, C=22, D=21, E=24.
                  Average score=89.6%. This will not be accepted by the State
                  Nursing Registration Council.
                </p>

                <p>
                  Minimum pass marks should be 50% in each of the Theory and
                  Practical papers separately.
                </p>

                <p>
                  Minimum pass marks shall be 40% for English only.
                </p>

                <p>
                  Theory and Practical exams for Introduction to Computer are
                  to be conducted as a School exam, and marks are to be sent to
                  the SNRC/Board for inclusion in the mark sheet.
                </p>

                <p>
                  A candidate has to pass in the theory and practical exam
                  separately in each paper.
                </p>

                <p>
                  If a candidate fails in either the theory or practical paper,
                  he/she has to re-appear for both the papers (Theory and
                  Practical).
                </p>

                <p>
                  Maximum number of candidates for practical examination should
                  not exceed 20 per day.
                </p>

                <p>
                  All practical examinations must be held in the respective
                  clinical areas.
                </p>

                <p>
                  One internal and one external examiner should jointly conduct
                  the practical examination for each student.
                </p>

              </div>

            </div>
          </section>


          {/* ================= ELIGIBILITY FOR ADMISSION ================= */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            <div className="bg-[#f0f8ff] px-6 md:px-8 py-3 border-l-4 border-[#151b54]">
              <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
                Eligibility for Admission to Examination
              </h2>
            </div>

            <div className="px-6 md:px-8 py-7">

              <p className="text-gray-600 text-[15px] md:text-base leading-7 mb-6">
                A candidate shall be eligible for the admission to the State
                Council/Board examination if the Principal of the school
                certifies that:
              </p>

              <div className="space-y-5">

                {/* A */}
                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f0f8ff] text-[#151b54] font-bold flex items-center justify-center">
                    a
                  </span>

                  <p className="text-gray-600 text-[15px] md:text-base leading-7 pt-0.5">
                    She/he has completed not less than eleven months of the
                    course.
                  </p>
                </div>


                {/* B */}
                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f0f8ff] text-[#151b54] font-bold flex items-center justify-center">
                    b
                  </span>

                  <div className="text-gray-600 text-[15px] md:text-base leading-7 space-y-3">
                    <p>
                      A candidate must have a minimum of 80% attendance
                      (irrespective of the kind of absence) in theory and
                      practical in each subject for appearing for examination.
                    </p>

                    <p>
                      The diploma shall not be awarded to the student till
                      she/he has completed the clinical/field requirements.
                    </p>
                  </div>
                </div>


                {/* C */}
                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f0f8ff] text-[#151b54] font-bold flex items-center justify-center">
                    c
                  </span>

                  <p className="text-gray-600 text-[15px] md:text-base leading-7">
                    A candidate must secure 50% marks in internal assessment
                    separately in each theory and practical.
                  </p>
                </div>


                {/* D */}
                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f0f8ff] text-[#151b54] font-bold flex items-center justify-center">
                    d
                  </span>

                  <p className="text-gray-600 text-[15px] md:text-base leading-7">
                    The record of practical experience is complete.
                  </p>
                </div>

              </div>


              {/* Important Note */}
              <div className="mt-7 p-5 rounded-xl bg-[#f0f8ff] border-l-4 border-[#151b54]">
                <p className="text-sm md:text-base text-gray-600 leading-7">
                  The Principal shall send to the Council/Board the internal
                  assessment for each subject, i.e., both theory and
                  practical(s) before the start of the examination along with
                  the examination form.
                </p>
              </div>

            </div>
          </section>


          {/* ================= GRADING OF EXAMINATION ================= */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            <div className="bg-[#f0f8ff] px-6 md:px-8 py-3 border-l-4 border-[#151b54]">
              <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
                Grading of Examination
              </h2>
            </div>

            <div className="px-6 md:px-8 py-7">

              <p className="text-gray-600 text-[15px] md:text-base leading-7 mb-6">
                Examination shall be graded on aggregate marks of the entire
                three years of the training programme, as follows:
              </p>


              {/* Grading Table */}
              <div className="overflow-hidden rounded-xl border border-gray-200">

                <table className="w-full text-sm md:text-base">

                  <thead>
                    <tr className="bg-[#151b54] text-white">
                      <th className="text-left px-5 py-4 font-semibold">
                        Grade
                      </th>

                      <th className="text-left px-5 py-4 font-semibold">
                        Percentage
                      </th>
                    </tr>
                  </thead>

                  <tbody>

                    <tr className="border-b border-gray-100">
                      <td className="px-5 py-4 font-medium text-gray-800">
                        Distinction
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        80% and above
                      </td>
                    </tr>

                    <tr className="bg-[#f0f8ff] border-b border-gray-100">
                      <td className="px-5 py-4 font-medium text-gray-800">
                        First Division
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        70% to 79%
                      </td>
                    </tr>

                    <tr className="border-b border-gray-100">
                      <td className="px-5 py-4 font-medium text-gray-800">
                        Second Division
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        60% to 69%
                      </td>
                    </tr>

                    <tr>
                      <td className="px-5 py-4 font-medium text-gray-800">
                        Pass
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        50% to 59%
                      </td>
                    </tr>

                  </tbody>

                </table>

              </div>

            </div>
          </section>


          {/* ================= THEORY OF EXAMINATION ================= */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            <div className="bg-[#f0f8ff] px-6 md:px-8 py-3 border-l-4 border-[#151b54]">
              <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
                Theory of Examination
              </h2>
            </div>

            <div className="px-6 md:px-8 py-7">

              <div className="space-y-5">

                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white font-semibold flex items-center justify-center">
                    1
                  </span>

                  <p className="text-gray-600 text-[15px] md:text-base leading-7">
                    Nursing teacher with a minimum of five years of teaching
                    experience (recent) in a particular subject may be
                    appointed as paper setters and examiners for that
                    particular subject only.
                  </p>
                </div>


                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white font-semibold flex items-center justify-center">
                    2
                  </span>

                  <p className="text-gray-600 text-[15px] md:text-base leading-7">
                    Question paper should have a combination of essay, short
                    answer, and objective type questions as detailed in the
                    content.
                  </p>
                </div>


                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white font-semibold flex items-center justify-center">
                    3
                  </span>

                  <p className="text-gray-600 text-[15px] md:text-base leading-7">
                    All units of a subject and sub-subject should be given due
                    weightage in accordance with the instructional hours
                    prescribed.
                  </p>
                </div>

              </div>

            </div>
          </section>


          {/* ================= PRACTICAL EXAMINATION ================= */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            <div className="bg-[#f0f8ff] px-6 md:px-8 py-3 border-l-4 border-[#151b54]">
              <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
                Practical Examination
              </h2>
            </div>

            <div className="px-6 md:px-8 py-7">

              <div className="space-y-5">

                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white font-semibold flex items-center justify-center">
                    1
                  </span>

                  <p className="text-gray-600 text-[15px] md:text-base leading-7">
                    Practical examination is to be conducted in the respective
                    clinical area.
                  </p>
                </div>


                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white font-semibold flex items-center justify-center">
                    2
                  </span>

                  <p className="text-gray-600 text-[15px] md:text-base leading-7">
                    Nursing teacher with a minimum of five years of
                    teaching/clinical teaching experience in a particular
                    subject/clinical area may be appointed as a practical
                    examiner.
                  </p>
                </div>

              </div>

            </div>
          </section>


        </div>
      </section>

    </main>
  );
}