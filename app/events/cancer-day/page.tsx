export default function CancerDayPage() {
  const images = [
    "/cancer-day-1.jpg",
  ];

  return (
    <main className="bg-white min-h-screen">

      {/* PAGE TITLE */}
      <section className="pt-15 pb-12">
        <div className="max-w-7xl mx-auto px-10 md:px-16 lg:px-20 text-center">

          <h1 className="flex justify-center text-3xl md:text-4xl font-bold text-[#263238]">
            World Cancer Day
          </h1>

        </div>
      </section>

      {/* EVENT GALLERY */}
      <section className="max-w-7xl mx-auto px-10 md:px-16 lg:px-20 pb-16">

        {/* CENTER IMAGE */}
        <div className="flex justify-center">

          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg border border-gray-100 bg-white"
            >
              <img
                src={image}
                alt={`World Cancer Day - ${index + 1}`}
                className="w-[320px] md:w-[380px] lg:w-[420px] h-[260px] md:h-[280px] lg:h-[300px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}