import React from "react";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "../utility/Animation";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="pt-28 pb-20">
      <div className="container p-7">

        {/* Page Header */}
        <motion.h2
          variants={SlideRight(0.5)}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-5xl font-bold text-center"
        >
          Contact <span className="text-primary">Us</span>
        </motion.h2>

        <motion.p
          variants={SlideLeft(0.8)}
          initial="hidden"
          animate="visible"
          className="text-center text-gray-600 mt-4 max-w-2xl mx-auto"
        >
          Have questions or need expert IT assistance? Our team is ready to support your business with tailored digital solutions.
        </motion.p>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">

          {/* Contact Info Section */}
          <motion.div
            variants={SlideRight(1)}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <h3 className="text-3xl font-semibold">Get In Touch</h3>
            <p className="text-gray-600">
              Our support team is available 24/7 to assist with inquiries regarding
              cybersecurity, cloud solutions, software development, and IT infrastructure.
            </p>

            {/* Details */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-primary text-2xl" />
                <p className="text-gray-700 text-lg">+254 713 336 539</p>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-primary text-2xl" />
                <p className="text-gray-700 text-lg">frajaytech@gmail.com</p>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-primary text-2xl" />
                <p className="text-gray-700 text-lg">
                  Nairobi, Kenya – FrajayTech HQ
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            variants={SlideLeft(1.3)}
            initial="hidden"
            animate="visible"
            className="bg-white shadow-lg p-8 rounded-xl space-y-6"
          >
            <div>
              <label className="block text-gray-700 font-semibold">Full Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 p-3 rounded-md focus:outline-primary"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold">Email Address</label>
              <input
                type="email"
                className="w-full border border-gray-300 p-3 rounded-md focus:outline-primary"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold">Message</label>
              <textarea
                className="w-full border border-gray-300 p-3 rounded-md h-32 resize-none focus:outline-primary"
                placeholder="Write your message here..."
              />
            </div>

            <button className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:opacity-90 duration-200">
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
