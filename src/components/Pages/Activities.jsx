const Activities = ({ activities }) => {
  return (
    <section
      id="activities"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-emerald-800 text-center mb-12 sm:mb-16">
          কার্যক্রম
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="text-right order-2 lg:order-1">
            <h3 className="text-2xl sm:text-3xl lg:text-5xl font-semibold mb-4 sm:mb-6 whitespace-pre-line">
              {activities.featured.title}
            </h3>
            <p className="text-lg sm:text-xl lg:text-2xl font-light leading-relaxed">
              {activities.featured.description}
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <img
              src={activities.featured.image}
              alt="Activity"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {activities.list.map((activity) => (
            <div
              key={activity.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <img
                src={activity.image}
                alt={activity.title}
                className="w-full h-48 sm:h-56 object-cover"
              />
              <div className="p-4 sm:p-6">
                <h4 className="text-xl sm:text-2xl lg:text-3xl font-semibold">
                  {activity.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
