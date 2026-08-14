export default function CodeOfConductPage() {
  const schoolRules = [
    "Discipline of the institute is to be strictly maintained. For breach of discipline, a student may be fined.",

    "Leave applications have to be approved and signed by the respective class teachers & Principal before taking leave.",

    "Absenteeism has to be informed to the class teacher & Principal before 10am.",

    "90% attendance is essential in classes and 100% in practical areas.",

    "Students will not be allowed to meet/entertain their relatives during school hours, except in emergencies.",

    "Students have to keep their phones on silent mode in the classroom and in clinicals.",

    "Students should maintain discipline and silence in the classes, corridors, and library.",

    "Students should make every effort to take care of college and hospital property and help in maintaining the same.",

    "Students must carry their ID cards with uniforms in the college premises as well as in clinicals.",

    "Students have to be punctual and regular in attending theory and practical classes.",

    "The regular college timings are 9:30am to 3:45pm.",

    "Absence during examinations is not permitted for any emergencies.",

    "Greetings should be done every time during college premises.",

    "Students have to submit their study assignments within the stipulated time to the concerned teachers.",

    "A student nurse must come in clean and tidy uniform with hair tied up and nails trimmed, with a 3-pin tied dupatta. No high heels are allowed (small bindi and 1 bangle are allowed for married people).",

    "No long earrings or finger rings should be worn in the clinical area; only small studs are allowed.",

    "A student nurse is not allowed to receive gifts or gratuity of any sort at any time from patients of the hospital.",
  ];

  const antiRaggingRules = [
    "Any conduct by any student or students whether by words spoken or written or by an act which has the effect of teasing, treating or handling with rudeness a fresher or any other student.",

    "Including in rowdy or undisciplined activities by any student or students which causes or is likely to cause annoyance, hardship, physical or psychological harm or to raise fear or apprehension thereof in any fresher or any other student.",

    "Asking any student to do any act which such student will not in the ordinary course do and which has the effect of causing or generating a sense of shame, or torment or embarrassment so as to adversely affect the physique or psyche of such fresher or any other student.",

    "Any act by a senior student that prevents, disrupts or disturbs the regular academic activity of any other student or fresher.",

    "Exploiting the services of a fresher or any other student for completing the academic tasks assigned to an individual or a group of students.",

    "Any act of financial extortion or forceful expenditure burden put on a fresher or any other student by students.",

    "Any act of physical abuse including all variants of it; sexual abuse, homosexual assaults, stripping, forcing obscene / lewd acts, gestures, causing bodily harm or any other danger to health or person.",

    "Any act or abuse by spoken words, emails, posts, public insults which would also include deriving perverted pleasure, vicarious or sadistic thrill from actively or passively participating in the discomfiture to fresher or any other student.",

    "Any act that affects the mental health and self-confidence of a fresher or any other student with or without an intent to derive a sadistic pleasure or showing off power, authority or superiority by a student over any fresher or any other student.",
  ];

  const punishments = [
    "Suspension from attending classes.",

    "Withholding/withdrawing scholarship/fellowship and other benefits.",

    "Debarring from appearing in any test/examination or other evaluation process.",

    "Withholding results.",

    "Debarring from representing the institution in any regional, national or international meet, tournament, youth Festival etc.",

    "Suspension/expulsion from the hostel.",

    "Cancellation of admission.",

    "Rustication from the institution for a period ranging from 1 to 4 semesters.",

    "Expulsion from the institution and consequent debarring from admission to any other institution.",

    "Fine ranging between Rs.25,000/- and Rs.1,00,000/-.",

    "Collective punishment: when the persons committing or abetting the crime of ragging are not identified, the institution shall resort to collective punishment as a deterrent to ensure community pressure on the potential raggers.",
  ];

  return (
    <main className="bg-white">

      {/* PAGE HEADER */}
      <section className="pt-10 pb-6 mb-4">
        <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-12">

          <div className="flex items-center gap-4">

            <div className="w-1.5 h-9 md:h-10 bg-[#151b54] rounded-full" />

            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
              Code of Conduct
            </h1>

          </div>

        </div>
      </section>


      {/* SCHOOL RULES */}
      <section className="pb-16">

        <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-12">

          {/* SECTION HEADING */}
          <div className="bg-[#f0f8ff] rounded-2xl px-6 md:px-8 py-2 mb-6 border border-[#e1edf7]">

            <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
              School Rules and Regulations
            </h2>

          </div>


          {/* RULES */}
          <div className="space-y-4">

            {schoolRules.map((rule, index) => (

              <div
                key={index}
                className="flex gap-4 p-5 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >

                {/* NUMBER */}
                <div className="shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>


                {/* TEXT */}
                <p className="text-gray-600 text-[15px] md:text-base leading-7">
                  {rule}
                </p>

              </div>

            ))}

          </div>


          {/* ANTI RAGGING */}
          <div className="mt-16">

            <div className="bg-[#f0f8ff] rounded-2xl px-6 md:px-8 py-4 mb-6 border border-[#e1edf7]">

              <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
                Anti Ragging Policy
              </h2>

            </div>


            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 md:p-8 mb-6">

              <p className="text-gray-600 text-[15px] md:text-base leading-7 text-justify">
                AICTE/UGC Regulations as per the Directives of the Supreme
                Court. Ragging constitutes one or more of any of the
                following acts as per the AICTE/UGC Act:
              </p>

            </div>


            {/* ANTI RAGGING RULES */}
            <div className="space-y-4">

              {antiRaggingRules.map((rule, index) => (

                <div
                  key={index}
                  className="flex gap-4 p-5 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >

                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>

                  <p className="text-gray-600 text-[15px] md:text-base leading-7 text-justify">
                    {rule}
                  </p>

                </div>

              ))}

            </div>

          </div>


          {/* PUNISHMENTS */}
          <div className="mt-16">

            <div className="bg-[#f0f8ff] rounded-2xl px-6 md:px-8 py-4 mb-6 border border-[#e1edf7]">

              <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
                Punishments
              </h2>

            </div>


            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 md:p-8 mb-6">

              <p className="text-gray-600 text-[15px] md:text-base leading-7">
                Depending upon the nature and gravity of the offence as
                established, the possible punishments as per AICTE/UGC
                Section 9 for those found guilty of ragging at the
                institution level, shall be any one or any combination of
                the following:
              </p>

            </div>


            {/* PUNISHMENT LIST */}
            <div className="space-y-4">

              {punishments.map((punishment, index) => (

                <div
                  key={index}
                  className="flex gap-4 p-5 md:p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >

                  <div className="shrink-0 w-6 h-6 rounded-full bg-[#151b54] text-white flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>

                  <p className="text-gray-600 text-[15px] md:text-base leading-7">
                    {punishment}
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