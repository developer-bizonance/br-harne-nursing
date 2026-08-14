export default function OrientationProgramDayPage() {
  const images = [
    "/OrientationProgramDay1.jpg",
    "/OrientationProgramDay2.jpg",
    "/OrientationProgramDay3.jpg",
  ];

  return (
    <main className="bg-white min-h-screen">

      {/* PAGE TITLE */}
      <section className="pt-15 pb-12">
        <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">

          <h1 className="flex justify-center gap-4 text-3xl md:text-4xl font-bold text-[#263238]">
            
            Orientation Program for Academic Year 2024-25
          </h1>

        </div>
      </section>


      {/* EVENT GALLERY */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg border border-gray-100 bg-white"
            >
              <img
                src={image}
                alt={`Orientation Program Day ${index + 1}`}
                className="w-full h-[300px] md:h-[320px] lg:h-[310px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}