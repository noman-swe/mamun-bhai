const Timeline = ({ timeline }) => {
  return (
    <section
      id="timeline"
      className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-emerald-800"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white text-center mb-16">
          টাইমলাইন
        </h2>

        <div className="relative">
          {/* Center line */}
          <div className="hidden sm:block absolute left-1/2 top-0 h-full w-1 bg-white/30 -translate-x-1/2" />

          <div className="space-y-16">
            {timeline.reverse().map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col sm:flex-row items-center ${
                  index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
                }`}
              >
                {/* Dot */}
                <div className="absolute sm:left-1/2 sm:-translate-x-1/2 z-10">
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center border-4 border-emerald-800">
                    <span className="text-emerald-800 font-bold">
                      {item.year}
                    </span>
                  </div>
                </div>

                {/* Card */}
                <div
                  className={`mt-8 sm:mt-0 sm:w-[45%] bg-white rounded-xl shadow-lg p-6 sm:p-8 ${
                    index % 2 === 0
                      ? "sm:mr-auto sm:text-right"
                      : "sm:ml-auto sm:text-left"
                  }`}
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-emerald-800 whitespace-pre-line">
                    {item.title}
                  </h3>

                  {item.description && (
                    <p className="mt-3 text-gray-700 text-base sm:text-lg leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
