import React from "react";

const Vision = ({ visionItems }) => {
  return (
    <section id="vision" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-emerald-800 text-center mb-16">
          ভিশন
        </h2>

        <div className="grid gap-12 sm:gap-16">
          {visionItems.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-3xl shadow-lg sm:flex sm:items-center sm:gap-8 p-8 transition-transform transform hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Circle with number */}
              <div className="shrink-0 flex items-center justify-center mb-6 sm:mb-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-300 border-2 border-gray-300 rounded-full flex items-center justify-center transition-all duration-300 group-hover:w-24 group-hover:h-24 sm:group-hover:w-28 sm:group-hover:h-28 group-hover:bg-emerald-800">
                  <span className="text-4xl sm:text-6xl font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.id}
                  </span>
                </div>
              </div>

              {/* Text content */}
              <div className="sm:flex-1">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 text-gray-400 group-hover:text-emerald-800 transition-colors duration-300">
                  ভিশন {item.id}
                </h3>
                <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-gray-400 group-hover:text-emerald-800 transition-colors duration-300">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vision;
