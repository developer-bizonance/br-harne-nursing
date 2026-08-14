export default function WorldLiverDay() {
  const images = [
    "/liver-day-1.jpg",
    "/liver-day-2.jpg",
    "/liver-day-3.jpg",
    "/liver-day-4.jpg",
  ];

  return (
    <main className="bg-white min-h-screen">

      {/* PAGE TITLE */}
      <section className="pt-15 pb-12">
        <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">

          <h1 className="flex justify-center gap-4 text-3xl md:text-4xl font-bold text-[#263238]">
            
            World Liver Day 2025 Theme- Food Is Medicine
          </h1>

        </div>
      </section>


      {/* EVENT GALLERY */}
      <section className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">

        {/* 4 IMAGES IN ONE ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg border border-gray-100 bg-white"
            >
              <img
                src={image}
                alt={`World Cancer Day - ${index + 1}`}
                className="w-full h-[156px] md:h-[250px] lg:h-[300px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}