export default function LampLightingCeremonyPage() {
  const images = [
    "/Lamp Lighting Ceremony1.jpg",
    "/Lamp Lighting Ceremony2.jpg",
    "/Lamp Lighting Ceremony3.jpg",
    "/Lamp Lighting Ceremony4.jpg",
    "/Lamp Lighting Ceremony5.jpg",
    "/Lamp Lighting Ceremony6.jpg",
    "/Lamp Lighting Ceremony7.jpg",
    "/Lamp Lighting Ceremony8.jpg",
    "/Lamp Lighting Ceremony9.jpg",
    "/Lamp Lighting Ceremony10.jpg",
    "/Lamp Lighting Ceremony11.jpg",
    "/Lamp Lighting Ceremony12.jpg",
    "/Lamp Lighting Ceremony13.jpg",
    "/Lamp Lighting Ceremony14.jpg",
    "/Lamp Lighting Ceremony15.jpg",
    "/Lamp Lighting Ceremony16.jpg",
    "/Lamp Lighting Ceremony17.jpg",
    "/Lamp Lighting Ceremony18.jpg",
    "/Lamp Lighting Ceremony19.jpg",
    "/Lamp Lighting Ceremony20.jpg",
    "/Lamp Lighting Ceremony21.jpg",
    "/Lamp Lighting Ceremony22.jpg",
    "/Lamp Lighting Ceremony23.jpg",
    "/Lamp Lighting Ceremony24.jpg",
    "/Lamp Lighting Ceremony25.jpg",
    "/Lamp Lighting Ceremony26.jpg",
  ];

  return (
    <main className="bg-white min-h-screen">

      {/* PAGE TITLE */}
      <section className="pt-15 pb-12">
        <div className="max-w-7xl mx-auto px-5 md:px-8 text-center">

          <h1 className="flex justify-center gap-4 text-3xl md:text-4xl font-bold text-[#263238]">
            
            Lamp Lighting Ceremony 2023-24
          </h1>

        </div>
      </section>


      {/* EVENT GALLERY */}
      <section className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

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