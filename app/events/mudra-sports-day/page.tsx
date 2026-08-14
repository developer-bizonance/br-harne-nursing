export default function MudraDay() {
  const images = [
    "/mudra-day-1.jpg",
    "/mudra-day-2.jpg",
    "/mudra-day-3.jpg",
    "/mudra-day-4.jpg",
  ];

  return (
    <main className="bg-white min-h-screen">

      {/* PAGE TITLE */}
      <section className="pt-15 pb-12">
        <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">

          <h1 className="flex justify-center gap-4 text-3xl md:text-4xl font-bold text-[#263238]">
            
            Mudra 2023-24 Sports Day
          </h1>

        </div>
      </section>


      {/* EVENT GALLERY */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">

        {/* 4 IMAGES IN ONE ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-lg border border-gray-100 bg-white"
            >
              <img
                src={image}
                alt={`World Cancer Day - ${index + 1}`}
                className="w-full h-[260px] md:h-[280px] lg:h-[300px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}

        </div>

      </section>

    </main>
  );
}