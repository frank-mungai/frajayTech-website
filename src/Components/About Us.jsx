import React from "react";
import { SlideLeft, SlideRight } from "../utility/Animation";
import bgnImg from "../assets/aboutus.png";
import { motion } from "framer-motion";


const About = () => {
  return (
    <section className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Page Title */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
          About Us
        </h1>

        {/* Company Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed">
              frajayTech Solutions is a modern IT company providing cutting-edge solutions 
              for businesses, schools, startups, and enterprises. Our expertise spans 
              Cloud Infrastructure, Cybersecurity, Web & App Development, Managed IT Support, 
              and Software Consulting. We focus on delivering smart, secure, and scalable digital solutions.
            </p>
          </div>
          <div>
            <motion.img
            variants={SlideRight(0.6)}
            initial="hidden"
            animate="visible"
            src={bgnImg}
            alt="IT Services Banner"
            className="w-[350px] md:w-[550px] xl:w-[700px] drop-shadow"
          />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Our Mission</h3>
            <p className="text-gray-600">
              To empower organizations with innovative and secure IT solutions, enabling them 
              to grow digitally, efficiently, and sustainably.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Our Vision</h3>
            <p className="text-gray-600">
              To become a trusted global IT partner, recognized for transforming businesses 
              through technology and delivering exceptional digital experiences.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {["Alice", "Bob", "Charlie", "Diana"].map((member, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow duration-300 text-center">
                <img
                  src="https://via.placeholder.com/150"
                  alt={member}
                  className="rounded-full mx-auto mb-4"
                />
                <h4 className="font-semibold text-gray-800">{member}</h4>
                <p className="text-gray-600 text-sm">Team Member</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
