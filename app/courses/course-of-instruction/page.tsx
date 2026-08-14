export default function CourseOfInstructionPage() {
  return (
    <main className="bg-[#f8fafc]">

      {/* PAGE HEADER */}
      <section className="bg-[#f8fafc] py-10">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-3">
          <h1 className="flex items-center gap-4 text-3xl md:text-3xl font-bold text-[#263238]">
            <span className="w-[5px] h-10 bg-[#151b54] rounded-full shrink-0"></span>
            Course of Instruction
          </h1>
        </div>
      </section>


      {/* MAIN CONTENT */}
      <section className="max-w-6xl mx-auto px-3 md:px-8">


        {/* ========================================================= */}
        {/* FIRST YEAR */}
        {/* ========================================================= */}

        <CourseSection title="First Year">

          <CourseTable
            columns={["Subjects", "Theory (hours)", "Practical (hours)"]}
            rows={[
              [
                <>
                  <strong>Bio Sciences</strong>
                  <br />
                  -Anatomy &amp; Physiology
                  <br />
                  -Microbiology
                </>,
                <>
                  120
                  <br />
                  90
                  <br />
                  30
                </>,
                "-"
              ],
              [
                <>
                  <strong>Behavioral Sciences</strong>
                  <br />
                  -Psychology
                  <br />
                  -Sociology
                </>,
                <>
                  60
                  <br />
                  40
                  <br />
                  20
                </>,
                "-"
              ],
              [
                <>
                  <strong>Nursing Foundations</strong>
                  <br />
                  -Fundamentals of Nursing
                  <br />
                  -First Aid
                </>,
                <>
                  210
                  <br />
                  190
                  <br />
                  20
                </>,
                "200 (lab) | 680 (clinic) (22 weeks)"
              ],
              ["Community Health Nursing", "180", "-"],
              ["CHN-1", "80", "-"],
              ["Environmental Hygiene", "30", "320 (8 weeks)"],
              ["Health Education & Communication Skills", "40", "-"],
              ["Nutrition", "30", "-"],
            ]}
          />

          <CourseTable
            columns={["Subjects", "Theory (hours)", "Practical (hours)"]}
            rows={[
              ["English", "30", "-"],
              ["Computer Education", "15", "15"],
              ["Co-curricular activities", "10", "-"],
              ["Total", "625 (16 weeks)", "1215 (30 weeks)"],
            ]}
            totalRow
          />

        </CourseSection>


        {/* ========================================================= */}
        {/* SECOND YEAR */}
        {/* ========================================================= */}

        <CourseSection title="Second Year">

          <CourseTable
            columns={["Subjects", "Theory (hours)", "Practical (hours)"]}
            rows={[
              ["Medical Surgical Nursing - I", "120", "800 (20 weeks)"],
              ["Medical Surgical Nursing - II", "120", "800 (20 weeks)"],
              ["Mental Health Nursing", "70", "320 (8 weeks)"],
              ["Child Health Nursing", "70", "320 (8 weeks)"],
              ["Co-curricular activities", "20", "-"],
              ["Total", "400 (10 weeks)", "1440 (36 weeks)"],
            ]}
            totalRow
          />

        </CourseSection>


        {/* ========================================================= */}
        {/* THIRD YEAR PART I */}
        {/* ========================================================= */}

        <CourseSection title="Third Year Part-1">

          <CourseTable
            columns={["Subjects", "Theory (hours)", "Practical (hours)"]}
            rows={[
              [
                "Midwifery & Gynecological Nursing",
                "140",
                "560 (14 weeks)"
              ],
              [
                "Community Health Nursing – II",
                "90",
                "160 (4 weeks)"
              ],
              ["Co-curricular", "10", "-"],
              ["Total", "240 hours (6 weeks)", "720 hours (18 weeks)"],
              ["Total Training Hours", "960", ""],
            ]}
            totalRow
          />

        </CourseSection>


        {/* ========================================================= */}
        {/* THIRD YEAR PART II */}
        {/* ========================================================= */}

        <CourseSection title="Third Year Part – II (Integrated supervised Internship)">

          <CourseTable
            columns={["Subjects", "Theory (hours)"]}
            rows={[
              ["Nursing Education", "20"],
              ["Introduction to Research & Statistics", "30"],
              ["Professional Trends & Adjustments", "30"],
              ["Nursing Administration & Ward Management", "40"],
              ["Total", "120 hours (2 weeks)"],
            ]}
            totalRow
          />

        </CourseSection>


        {/* ========================================================= */}
        {/* SCHEME OF EXAMINATION */}
        {/* ========================================================= */}

        <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-10">

          {/* SECTION HEADER */}
          <div className="bg-[#f0f8ff] px-6 md:px-8 py-3">
            <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
              Scheme of Examination
            </h2>
          </div>


          <div className="p-5 md:p-8">

            {/* FIRST YEAR EXAMINATION */}
            <h3 className="text-xl font-bold text-[#364152] mb-4 flex items-center gap-3">
              <span className="w-1 h-7 bg-[#151b54] rounded-full" />
              First Year
            </h3>

            <ResponsiveTable
              columns={[
                "Paper",
                "Subjects",
                "Total Marks",
                "Internal Assessment",
                "Council / Board Examination",
                "Weightage",
                "Duration of Examination (Hrs.)",
              ]}
              rows={[
                [
                  "1",
                  <>
                    Bioscience
                    <br />
                    -Anatomy &amp; Physiology
                    <br />
                    -Microbiology
                  </>,
                  "100",
                  "25",
                  "75",
                  <>
                    60%
                    <br />
                    35%
                  </>,
                  "3",
                ],
                [
                  "2",
                  <>
                    Behavioral Science
                    <br />
                    -Psychology
                    <br />
                    -Sociology
                  </>,
                  "100",
                  "25",
                  "75",
                  <>
                    60%
                    <br />
                    35%
                  </>,
                  "3",
                ],
                [
                  "3",
                  <>
                    Foundation of Nursing
                    <br />
                    -Fundamentals of Nursing
                    <br />
                    -First-aid
                  </>,
                  "100",
                  "25",
                  "75",
                  "-",
                  "3",
                ],
                [
                  "4",
                  <>
                    Community Health Nursing
                    <br />
                    -CHN-1
                    <br />
                    -Environmental Hygiene
                    <br />
                    -Health Education and Communication Skills
                    <br />
                    -Nutrition
                  </>,
                  "100",
                  "25",
                  "75",
                  <>
                    50%
                    <br />
                    10%
                    <br />
                    25%
                    <br />
                    15%
                  </>,
                  "3",
                ],
                [
                  "Practical I",
                  "Fundamentals of Nursing",
                  "100",
                  "50",
                  "50",
                  "-",
                  "-",
                ],
              ]}
            />


            {/* SECOND YEAR */}
            <h3 className="text-xl font-bold text-[#364152] mb-4 mt-12 flex items-center gap-3">
              <span className="w-1 h-7 bg-[#151b54] rounded-full" />
              Second Year
            </h3>

            <ResponsiveTable
              columns={[
                "Paper",
                "Subjects",
                "Total Marks",
                "Internal Assessment",
                "Council / Board Examination",
                "Weightage",
                "Duration of Examination (Hrs.)",
              ]}
              rows={[
                [
                  "1",
                  "Medical Surgical Nursing I",
                  "100",
                  "25",
                  "75",
                  "-",
                  "3",
                ],
                [
                  "2",
                  "Medical Surgical Nursing II",
                  "100",
                  "25",
                  "75",
                  "-",
                  "3",
                ],
                [
                  "3",
                  "Mental Health Nursing",
                  "100",
                  "25",
                  "75",
                  "-",
                  "3",
                ],
                [
                  "4",
                  "Child Health Nursing",
                  "100",
                  "25",
                  "75",
                  "-",
                  "3",
                ],
                [
                  "Practical I",
                  "Medical Surgical Nursing",
                  "100",
                  "50",
                  "50",
                  "-",
                  "-",
                ],
                [
                  "Practical II",
                  "Child Health Nursing",
                  "100",
                  "50",
                  "50",
                  "-",
                  "-",
                ],
                [
                  "Practical III",
                  "Mental Health Nursing",
                  "100",
                  "50",
                  "50*",
                  "-",
                  "-",
                ],
              ]}
            />


            {/* THIRD YEAR PART I */}
            <h3 className="text-xl font-bold text-[#364152] mb-4 mt-12 flex items-center gap-3">
              <span className="w-1 h-7 bg-[#151b54] rounded-full" />
              Third Year Part-1
            </h3>

            <ResponsiveTable
              columns={[
                "Paper",
                "Subjects",
                "Total Marks",
                "Internal Assessment",
                "Council / Board Examination",
                "Weightage",
              ]}
              rows={[
                [
                  "I",
                  "Midwifery & Gynecological Nursing",
                  "100",
                  "25",
                  "75",
                  "3",
                ],
                [
                  "II",
                  "Community Health Nursing – II",
                  "100",
                  "25",
                  "75",
                  "3",
                ],
                [
                  "Practical I",
                  "-",
                  "100",
                  "50",
                  "50",
                  "3",
                ],
                [
                  "Practical II",
                  "-",
                  "100",
                  "50",
                  "50",
                  "3",
                ],
              ]}
            />


            {/* THIRD YEAR PART II */}
            <h3 className="text-xl font-bold text-[#364152] mb-4 mt-12 flex items-center gap-3">
              <span className="w-1 h-7 bg-[#151b54] rounded-full" />
              Third Year Part-II (School Examination)
            </h3>

            <ResponsiveTable
              columns={[
                "Paper",
                "Subjects",
                "Total Marks",
                "Internal Assessment",
                "Council / Board Examination",
                "Weightage",
              ]}
              rows={[
                [
                  "I",
                  "Nursing Education & Introduction to Research & Statistics",
                  "100",
                  "50",
                  "50",
                  "3",
                ],
                [
                  "II",
                  "Professional Trends & Adjustment, Nursing administration & ward Management",
                  "100",
                  "50",
                  "50",
                  "3",
                ],
              ]}
            />

          </div>
        </section>


      </section>
    </main>
  );
}


/* ========================================================= */
/* COURSE SECTION COMPONENT */
/* ========================================================= */

function CourseSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-10">

      {/* SECTION TITLE */}
      <div className="bg-[#f0f8ff] px-6 md:px-8 py-3">
        <h2 className="text-xl md:text-2xl font-bold text-[#263238]">
          {title}
        </h2>
      </div>

      <div className="p-5 md:p-8">
        {children}
      </div>

    </section>
  );
}


/* ========================================================= */
/* COURSE TABLE */
/* ========================================================= */

function CourseTable({
  columns,
  rows,
  totalRow = false,
}: {
  columns: string[];
  rows: React.ReactNode[][];
  totalRow?: boolean;
}) {
  return (
    <div className="overflow-x-auto mb-6">

      <table className="w-full min-w-[650px] border-collapse text-[14px]">

        <thead>
          <tr className="bg-[#151b54] text-white">

            {columns.map((column, index) => (
              <th
                key={index}
                className="px-4 py-3 text-left font-semibold border border-[#151b54]"
              >
                {column}
              </th>
            ))}

          </tr>
        </thead>

        <tbody>
          {rows.map((row, rowIndex) => {
            const isTotal =
              totalRow && rowIndex === rows.length - 1;

            return (
              <tr
                key={rowIndex}
                className={`${
                  isTotal
                    ? "bg-[#f0f8ff] font-semibold"
                    : rowIndex % 2 === 0
                    ? "bg-white"
                    : "bg-[#f8fafc]"
                } hover:bg-[#f0f8ff] transition-colors`}
              >

                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className="px-4 py-3 text-gray-600 leading-6 border border-gray-200 align-top"
                  >
                    {cell}
                  </td>
                ))}

              </tr>
            );
          })}
        </tbody>

      </table>

    </div>
  );
}


/* ========================================================= */
/* RESPONSIVE EXAMINATION TABLE */
/* ========================================================= */

function ResponsiveTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">

      <table className="w-full min-w-[1000px] border-collapse text-[13px]">

        <thead>
          <tr className="bg-[#151b54] text-white">

            {columns.map((column, index) => (
              <th
                key={index}
                className="px-3 py-3 text-left font-semibold border border-[#151b54]"
              >
                {column}
              </th>
            ))}

          </tr>
        </thead>

        <tbody>

          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={`${
                rowIndex % 2 === 0
                  ? "bg-white"
                  : "bg-[#f8fafc]"
              } hover:bg-[#f0f8ff] transition-colors`}
            >

              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-3 py-3 text-gray-600 leading-6 border border-gray-200 align-top"
                >
                  {cell}
                </td>
              ))}

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}