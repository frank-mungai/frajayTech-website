import React, { useState } from "react";
import cloudMigrationImg from "../assets/cloud mitigation.png";
import webdev from "../assets/ecommerce.png"
import coop from "../assets/corporate.png"
import uiux from "../assets/uiux.png"
import cyb from "../assets/cybersec.png"
import netw from "../assets/networking.png"

// Sample portfolio data
const portfolioItems = [
  { id: 1, title: "E-Commerce Website", category: "Web Development", image: webdev, link: "#" },
  { id: 2, title: "Mobile App UI/UX", category: "App Design", image: uiux, link: "#" },
  { id: 3, title: "Cloud Migration Project", category: "Cloud Infrastructure", image:cloudMigrationImg, link: "#" },
  { id: 4, title: "Cybersecurity Audit", category: "Cybersecurity", image: cyb, link: "#" },
  { id: 5, title: "Corporate Branding Website", category: "Web Development", image:coop, link: "#" },
  { id: 6, title: "Networking Solution Setup", category: "Networking", image: netw, link: "#" },
];

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get unique categories
  const categories = ["All", ...new Set(portfolioItems.map(item => item.category))];

  // Filtered items
  const filteredItems = selectedCategory === "All"
    ? portfolioItems
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <section className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Page Title */}
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Our Portfolio</h1>

        {/* Category Buttons */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-semibold border ${
                selectedCategory === cat ? "bg-primary text-white border-primary" : "bg-white text-gray-800 border-gray-300"
              } hover:bg-primary hover:text-white transition-colors duration-300`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2 text-gray-800">{item.title}</h2>
                <p className="text-gray-600 mb-4">{item.category}</p>
                <a
                  href={item.link}
                  className="text-primary font-semibold hover:underline"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
