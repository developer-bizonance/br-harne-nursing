export default function MentalHealthDayPage() {
  const images = [
    "/mental-health-day-1.jpg",
    "/mental-health-day-2.jpg",
    "/mental-health-day-3.jpg",
  ];

  return (
    <main className="bg-white min-h-screen">

      {/* PAGE TITLE */}
      <section className="pt-15 pb-12">
        <div className="max-w-7xl mx-auto px-10 md:px-16 lg:px-20 text-center">

          <h1 className="flex justify-center text-3xl md:text-4xl font-bold text-[#263238]">
            World Mental Health Day Celebration
          </h1>

        </div>
      </section>

      {/* EVENT GALLERY */}
      <section className="max-w-7xl mx-auto px-10 md:px-16 lg:px-20 pb-16">

        {/* ONLY 2 IMAGES - CENTERED */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">

          {images.slice(0, 2).map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg border border-gray-100 bg-white"
            >
              <img
                src={image}
                alt={`World Mental Health Day 2025 - ${index + 1}`}
                className="w-[320px] md:w-[380px] lg:w-[420px] h-[260px] md:h-[280px] lg:h-[300px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}