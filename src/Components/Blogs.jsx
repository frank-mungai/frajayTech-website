import React from "react";
import { Link } from "react-router-dom";

// Sample blog data (you can replace with API later)
const blogPosts = [
  {
    id: 1,
    title: "How Cloud Computing is Transforming Businesses",
    date: "Nov 10, 2025",
    excerpt: "Cloud computing helps businesses scale faster, reduce costs, and improve collaboration...",
    link: "/blogs/1",
  },
  {
    id: 2,
    title: "Cybersecurity Best Practices for SMEs",
    date: "Nov 12, 2025",
    excerpt: "Protect your business from cyber threats with these essential security practices...",
    link: "/blogs/2",
  },
  {
    id: 3,
    title: "Top Trends in Web & App Development for 2025",
    date: "Nov 15, 2025",
    excerpt: "Stay ahead with the latest technologies and frameworks shaping web and mobile apps...",
    link: "/blogs/3",
  },
];

const Blogs = () => {
  return (
    <section className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Blog</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6">
                <p className="text-gray-400 text-sm mb-2">{post.date}</p>
                <h2 className="text-xl font-semibold mb-3 text-gray-800">{post.title}</h2>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <Link
                  to={post.link}
                  className="text-primary font-semibold hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;