export default function WorldEarthDayPage() {
  const images = [
    "/earth-day-1.jpg",
    "/earth-day-2.jpg",
    "/earth-day-3.jpg",
  ];

  return (
    <main className="bg-white min-h-screen">

      {/* PAGE TITLE */}
      <section className="pt-15 pb-12">
        <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 text-center">

          <h1 className="flex justify-center gap-4 text-3xl md:text-4xl font-bold text-[#263238]">
            World Earth Day 2025
          </h1>

        </div>
      </section>


      {/* EVENT GALLERY */}
      <section className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 pb-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg border border-gray-100 bg-white"
            >
              <img
                src={image}
                alt={`World Earth Day 2025 - ${index + 1}`}
                className="w-full h-[300px] md:h-[320px] lg:h-[310px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}