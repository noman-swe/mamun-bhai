import React, { useState } from "react";
import Footer from "./components/Layout/Footer";

const ResponsivePortfolio = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("আপনার বার্তা পাঠানো হয়েছে!");
  };

  const blogPosts = [
    {
      id: 1,
      title:
        "আমার বাংলায় সন্ত্রাসের কোন ঠাই হবে না , এ আমার আত্মবিশ্বাস, আমার ওয়াদা",
      date: "13 Jan 2025",
      excerpt:
        "জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ হয়ে সে জন্মগ্রহণ করে বাঘ ভালুক তার জীবনযাত্রার পনেরো- আনা মূলধন নিয়ে।",
      author: "মামুন হাসান",
      category: "ন্যাশনাল",
      image: "https://placehold.co/428x328",
    },
    {
      id: 2,
      title:
        "আমার বাংলায় সন্ত্রাসের কোন ঠাই হবে না , এ আমার আত্মবিশ্বাস, আমার ওয়াদা",
      date: "13 Jan 2025",
      excerpt:
        "জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ হয়ে সে জন্মগ্রহণ করে বাঘ ভালুক তার জীবনযাত্রার পনেরো- আনা মূলধন নিয়ে।",
      author: "মামুন হাসান",
      category: "ন্যাশনাল",
      image: "https://placehold.co/428x328",
    },
    {
      id: 3,
      title:
        "আমার বাংলায় সন্ত্রাসের কোন ঠাই হবে না , এ আমার আত্মবিশ্বাস, আমার ওয়াদা",
      date: "13 Jan 2025",
      excerpt:
        "জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ হয়ে সে জন্মগ্রহণ করে বাঘ ভালুক তার জীবনযাত্রার পনেরো- আনা মূলধন নিয়ে।",
      author: "মামুন হাসান",
      category: "ন্যাশনাল",
      image: "https://placehold.co/428x328",
    },
  ];

  const visionItems = [
    {
      id: 1,
      active: true,
      text: "জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ হয়ে সে জন্মগ্রহণ করে বাঘ ভালুক তার জীবনযাত্রার পনেরো- আনা মূলধন নিয়ে আসে প্রকৃতির মালখানা থেকে। জীবরঙ্গভূমিতে মানুষ এসে দেখা দেয় দুই শূন্য হাতে মুঠো মানুষ আসবার পূর্বেই জীবসৃষ্টিযজ্ঞে প্রকৃতির ভূরিব্যয়ের",
    },
    {
      id: 2,
      active: false,
      text: "জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ হয়ে সে জন্মগ্রহণ করে বাঘ ভালুক তার জীবনযাত্রার পনেরো- আনা মূলধন নিয়ে",
    },
    {
      id: 3,
      active: false,
      text: "জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ হয়ে সে জন্মগ্রহণ করে বাঘ ভালুক তার জীবনযাত্রার পনেরো- আনা মূলধন নিয়ে",
    },
    {
      id: 4,
      active: false,
      text: "জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ হয়ে সে জন্মগ্রহণ করে বাঘ ভালুক তার জীবনযাত্রার পনেরো- আনা মূলধন নিয়ে",
    },
  ];

  return (
    <div className="w-full bg-white overflow-x-hidden">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 bg-white z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4 border-b border-emerald-800">
            <div className="flex items-center space-x-3">
              <img
                src="https://placehold.co/60x60"
                alt="Logo"
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-full"
              />
              <span className="text-emerald-800 text-sm sm:text-base font-semibold hidden sm:block">
                বাংলাদেশ জাতীয়তাবাদী দল
              </span>
            </div>

            <nav className="hidden lg:flex space-x-6 xl:space-x-8">
              <a href="#home" className="text-emerald-800 font-bold">
                হোম
              </a>
              <a
                href="#about"
                className="text-black hover:text-emerald-800 transition"
              >
                এবাউট
              </a>
              <a
                href="#timeline"
                className="text-black hover:text-emerald-800 transition"
              >
                টাইমলাইন
              </a>
              <a
                href="#activities"
                className="text-black hover:text-emerald-800 transition"
              >
                কার্যক্রম
              </a>
              <a
                href="#vision"
                className="text-black hover:text-emerald-800 transition"
              >
                ভিশন
              </a>
              <a
                href="#blog"
                className="text-black hover:text-emerald-800 transition"
              >
                ব্লগ
              </a>
              <a
                href="#gallery"
                className="text-black hover:text-emerald-800 transition"
              >
                গ্যালারী
              </a>
              <a
                href="#contact"
                className="text-black hover:text-emerald-800 transition"
              >
                যোগাযোগ
              </a>
            </nav>

            <button className="lg:hidden p-2">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen pt-20 sm:pt-24">
        <div className="relative h-150 sm:h-175 lg:h-221.25">
          <img
            src="https://placehold.co/1440x885"
            alt="Hero"
            className="w-full h-full object-cover rounded-b-3xl sm:rounded-b-[50px]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent rounded-b-3xl sm:rounded-b-[50px]" />

          <div className="absolute bottom-12 sm:bottom-20 left-4 sm:left-8 lg:left-16 max-w-2xl">
            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-semibold text-emerald-800 mb-4 sm:mb-6">
              মামুন <span className="block">হাসান</span>
            </h1>
            <p className="text-white text-base sm:text-xl lg:text-2xl">
              তারুণ্যের প্রতীয়মান সূর্য, আপোষহীন সুনাগরিক নেতা
              <br />
              আগামীর সঞ্চার !
            </p>

            <div className="flex space-x-2 mt-6 sm:mt-8">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full transition ${
                    currentSlide === i
                      ? "bg-rose-600"
                      : "border-2 border-emerald-800 bg-transparent"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="relative">
              <div className="bg-zinc-100 rounded-tl-lg rounded-tr-[150px] sm:rounded-tr-[300px] p-6 sm:p-8">
                <img
                  src="https://placehold.co/500x800"
                  alt="Mamun Hasan"
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>

            <div className="text-right">
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-semibold text-emerald-800 mb-6 sm:mb-8">
                সম্পর্কে বিস্তারিত
              </h2>
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-normal mb-6 sm:mb-8">
                মামুন হাসান
              </h3>
              <p className="text-base sm:text-lg lg:text-2xl font-light leading-relaxed">
                জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ
                হয়ে সে জন্মগ্রহণ করে বাঘ ভালুক তার জীবনযাত্রার পনেরো- আনা মূলধন
                নিয়ে আসে প্রকৃতির মালখানা থেকে। জীবরঙ্গভূমিতে মানুষ এসে দেখা
                দেয় দুই শূন্য হাতে মুঠো মানুষ আসবার পূর্বেই জীবসৃষ্টিযজ্ঞে
                প্রকৃতির ভূরিব্যয়ের পালা শেষ হয়ে এসেছে।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section
        id="timeline"
        className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-emerald-800"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white text-center mb-12 sm:mb-16">
            টাইমলাইন
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
            {[
              {
                year: "২০০৮",
                title: "ড্যাফোডিল বিশ্ববিদ্যালয়\nছাত্র কাউন্সিল",
              },
              {
                year: "২০১০",
                title: "ড্যাফোডিল বিশ্ববিদ্যালয়\nসাধারণ ছাত্র সংঘ",
              },
              { year: "২০২৪", title: "ঘেন্ট বিশ্ববিদ্যালয়\nছাত্র কাউন্সিল" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 sm:border-6 border-white flex items-center justify-center mb-4">
                  <span className="text-4xl sm:text-5xl text-white font-normal">
                    {item.year}
                  </span>
                </div>
                <p className="text-lg sm:text-xl font-bold text-white whitespace-pre-line">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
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
              <h3 className="text-2xl sm:text-3xl lg:text-5xl font-semibold mb-4 sm:mb-6">
                মামুন হাসানের
                <br />
                পর্তুগাল ভ্রমণ ও বিশ্বরাজনীতি
              </h3>
              <p className="text-lg sm:text-xl lg:text-2xl font-light leading-relaxed">
                জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ
                হয়ে সে জন্মগ্রহণ করে বাঘ ভালুক তার জীবনযাত্রার পনেরো- আনা মূলধন
                নিয়ে আসে প্রকৃতির মালখানা থেকে।
              </p>
            </div>

            <div className="order-1 lg:order-2">
              <img
                src="https://placehold.co/616x461"
                alt="Activity"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {[
              "মামুন হাসান এর সাথে মতবিনিময় করেন সাবেক ড্যাফোডিলিয়ানেরা - এক অনন্য দুয়ার",
              "আমার বাংলায় বৈষম্যের কোন ঠাই হবে না , এ আমার ওয়াদা -মামুন হাসান",
            ].map((title, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <img
                  src="https://placehold.co/295x221"
                  alt={`Activity ${index + 2}`}
                  className="w-full h-48 sm:h-56 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <h4 className="text-xl sm:text-2xl lg:text-3xl font-semibold">
                    {title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section
        id="vision"
        className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-emerald-800 text-center mb-12 sm:mb-16">
            ভিশন
          </h2>

          <div className="space-y-8 sm:space-y-12">
            {visionItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-center"
              >
                <div className="sm:col-span-3 flex items-center justify-center sm:justify-start space-x-4">
                  <div
                    className={`
                    ${
                      item.active
                        ? "w-32 h-32 sm:w-44 sm:h-44 bg-emerald-800"
                        : "w-16 h-16 bg-gray-300 border-2 border-gray-300"
                    } 
                    rounded-full flex items-center justify-center
                  `}
                  >
                    <span
                      className={`
                      text-6xl sm:text-8xl font-bold 
                      ${item.active ? "text-white" : "hidden"}
                    `}
                    >
                      {item.id}
                    </span>
                  </div>
                  <h3
                    className={`
                    text-3xl sm:text-4xl lg:text-5xl font-bold
                    ${item.active ? "text-emerald-800" : "text-gray-400"}
                  `}
                  >
                    ভিশন
                  </h3>
                </div>

                <div className="sm:col-span-9">
                  <p
                    className={`
                    text-lg sm:text-xl lg:text-2xl leading-relaxed
                    ${item.active ? "text-emerald-800" : "text-gray-400"}
                  `}
                  >
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section
        id="blog"
        className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-emerald-800 mb-4 sm:mb-0">
              ব্লগ
            </h2>
            <a
              href="#all-blogs"
              className="text-emerald-800 text-lg sm:text-xl lg:text-2xl hover:underline"
            >
              সব ব্লগসমূহ →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-gray-100 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 sm:h-80 object-cover"
                />
                <div className="p-4 sm:p-6">
                  <p className="text-xs sm:text-sm text-gray-400 font-bold mb-2">
                    {post.date}
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold mb-4 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="border-t border-gray-300 pt-4 flex items-center justify-between">
                    <div className="flex space-x-2">
                      <span className="px-3 py-1 bg-gray-200 rounded-full text-xs">
                        {post.author}
                      </span>
                      <span className="px-3 py-1 bg-gray-200 rounded-full text-xs">
                        {post.category}
                      </span>
                    </div>
                    <a
                      href="#"
                      className="text-emerald-800 text-xs font-semibold hover:underline"
                    >
                      বিস্তারিত →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-emerald-800"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-center mb-12 sm:mb-16">
            গ্যালারী
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-lg">
                <img
                  src="https://placehold.co/328x274"
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-emerald-800 mb-4 sm:mb-0">
              যোগাযোগ
            </h2>
            {/* <a
              href="#all-blogs"
              className="text-emerald-800 text-lg sm:text-xl lg:text-2xl hover:underline"
            >
              সব ব্লগসমূহ →
            </a> */}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <div className="bg-emerald-800/20 rounded-full py-4 px-6 text-center mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-emerald-800">
                  যুক্ত হোণ মামুন হাসানের সাথে
                </h3>
              </div>

              <p className="text-emerald-800 text-base sm:text-lg lg:text-xl mb-8 leading-relaxed">
                জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের। কিন্তু সবচেয়ে অসম্পূর্ণ
                হয়ে সে জন্মগ্রহণ করে বাঘ ভালুক তার জীবনযাত্রার পনেরো- আনা মূলধন
                নিয়ে জীবের মধ্যে সবচেয়ে সম্পূর্ণতা মানুষের।
              </p>

              <div className="space-y-4">
                {[
                  "খুবী চমৎকার কিছু ফ্যাক্ট ১",
                  "খুবী চমৎকার কিছু ফ্যাক্ট ২",
                  "খুবী চমৎকার কিছু ফ্যাক্ট ৩",
                  "খুবী চমৎকার কিছু ফ্যাক্ট ৪",
                ].map((fact, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-5 h-5 border-2 border-emerald-800 shrink-0" />
                    <span className="text-emerald-800 text-lg sm:text-xl font-semibold">
                      {fact}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="ফার্ষ্ট নেইম"
                  className="w-full px-6 py-4 bg-zinc-900 text-white rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-800"
                  required
                />
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="লাস্ট নেইম"
                  className="w-full px-6 py-4 bg-zinc-900 text-white rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-800"
                  required
                />
              </div>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="ফোন নম্বর"
                className="w-full px-6 py-4 bg-zinc-900 text-white rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-800"
                required
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="আপনার ম্যাসেজ"
                rows="5"
                className="w-full px-6 py-4 bg-zinc-900 text-white rounded-3xl focus:outline-none focus:ring-2 focus:ring-emerald-800 resize-none"
                required
              />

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

      {/* Footer */}
      <Footer />
    </div>
  );
};
export default ResponsivePortfolio;
