import { useEffect, useState } from "react";

const Hero = ({ hero }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slides every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % hero.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [hero.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % hero.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + hero.length) % hero.length);
  };

  return (
    <section id="home" className="relative min-h-screen pt-20 sm:pt-24">
      <div className="relative h-150 sm:h-175 lg:h-221.25 overflow-hidden">
        {/* Slides */}
        {hero.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentSlide === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover rounded-b-3xl sm:rounded-b-[50px]"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/70 to-transparent rounded-b-3xl sm:rounded-b-[50px]" />

            <div className="absolute bottom-12 sm:bottom-20 left-4 sm:left-8 lg:left-16 max-w-2xl">
              <h1 className="text-5xl sm:text-7xl lg:text-9xl font-semibold mb-4 sm:mb-6 drop-shadow-lg">
                <span className="text-emerald-700">মামু</span>
                <span className="text-red-800">ন হা</span>
                <span className="text-emerald-700">সান</span>
              </h1>

              <p className="text-white text-base sm:text-xl lg:text-2xl whitespace-pre-line drop-shadow-md">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/30 hover:bg-white/50 rounded-full flex items-center justify-center transition backdrop-blur-sm"
          aria-label="Previous slide"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/30 hover:bg-white/50 rounded-full flex items-center justify-center transition backdrop-blur-sm"
          aria-label="Next slide"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 sm:bottom-20 right-4 sm:right-8 lg:right-16 flex space-x-2">
          {hero.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full transition-all duration-300 ${
                currentSlide === i
                  ? "bg-rose-600 w-8 sm:w-10"
                  : "border-2 border-emerald-800 bg-transparent hover:bg-emerald-800/30"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
