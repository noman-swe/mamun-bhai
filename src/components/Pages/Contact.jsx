import { useState } from "react";

const Contact = ({ contact }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error as user types
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim())
      newErrors.firstName = "ফার্ষ্ট নেইম আবশ্যক।";
    if (!formData.phone.trim()) newErrors.phone = "WhatsApp নম্বর আবশ্যক।";
    if (!formData.message.trim()) newErrors.message = "বার্তা আবশ্যক।";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return; // Stop submission if errors exist
    }

    console.log("Form submitted:", formData);
    alert("আপনার বার্তা পাঠানো হয়েছে!");
    setFormData({ firstName: "", lastName: "", phone: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-12">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-emerald-800 mb-4 sm:mb-0">
            যোগাযোগ
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left info section */}
          <div>
            <div className="bg-emerald-800/20 rounded-full py-4 px-6 text-center mb-6">
              <h3 className="text-lg sm:text-xl font-bold text-emerald-800">
                {contact.heading}
              </h3>
            </div>

            <p className="text-emerald-800 text-base sm:text-lg lg:text-xl mb-8 leading-relaxed">
              {contact.description}
            </p>

            <div className="space-y-4">
              {contact.facts.map((fact, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-5 h-5 border-2 border-emerald-800 shrink-0" />
                  <span className="text-emerald-800 text-lg sm:text-xl font-semibold">
                    {fact}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right form section */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {/* First Name & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* First Name */}
              <div className="flex flex-col">
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="ফার্ষ্ট নেইম"
                  className={`w-full px-6 py-4 bg-zinc-900 text-white rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-800 ${
                    errors.firstName ? "border-2 border-red-500" : ""
                  }`}
                />
                {errors.firstName && (
                  <span className="text-red-500 mt-1 text-sm">
                    {errors.firstName}
                  </span>
                )}
              </div>

              {/* Last Name (optional) */}
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                placeholder="লাস্ট নেইম"
                className="w-full px-6 py-4 bg-zinc-900 text-white rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-800"
              />
            </div>

            {/* WhatsApp Number */}
            <div className="flex flex-col">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="WhatsApp নম্বর"
                className={`w-full px-6 py-4 bg-zinc-900 text-white rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-800 ${
                  errors.phone ? "border-2 border-red-500" : ""
                }`}
              />
              {errors.phone && (
                <span className="text-red-500 mt-1 text-sm">
                  {errors.phone}
                </span>
              )}
            </div>

            {/* Message */}
            <div className="flex flex-col">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="আপনার ম্যাসেজ"
                rows="5"
                className={`w-full px-6 py-4 bg-zinc-900 text-white rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-800 resize-none ${
                  errors.message ? "border-2 border-red-500" : ""
                }`}
              />
              {errors.message && (
                <span className="text-red-500 mt-1 text-sm">
                  {errors.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full sm:w-auto px-12 py-4 bg-emerald-800 text-white text-lg font-bold rounded-3xl hover:bg-emerald-700 transition"
            >
              পাঠান
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
