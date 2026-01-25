export const Gallery = ({ gallery }) => {
  return (
    <section
      id="gallery"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-emerald-800"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center mb-12 sm:mb-16">
          গ্যালারী
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {gallery.images.map((img) => (
            <div
              key={img.id}
              className="aspect-square overflow-hidden rounded-lg"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
