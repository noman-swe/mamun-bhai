import React from "react";

const Blog = ({ blogPosts }) => {
  return (
    <section id="blog" className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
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
                    href={post.link}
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
  );
};

export default Blog;
