import React from "react";

const About = ({ about }) => {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="relative">
            <div className="bg-zinc-100 rounded-tl-lg rounded-tr-[150px] sm:rounded-tr-[300px] p-6 sm:p-8">
              <img
                src={about.image}
                alt={about.name}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>

          <div className="text-right">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-semibold text-emerald-800 mb-6 sm:mb-8">
              {about.title}
            </h2>
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-normal mb-6 sm:mb-8">
              {about.name}
            </h3>
            <p className="text-base sm:text-lg lg:text-2xl font-light leading-relaxed">
              {about.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
