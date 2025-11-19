import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bottom-0 left-0 w-full z-50 bg-primary text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">frajayTech Solutions</h2>
          <p className="mt-4 text-gray-200 text-sm leading-relaxed">
            Providing modern IT solutions—Cloud, Cybersecurity, Web Development,  
            and Managed Support—for businesses, schools, startups & enterprise clients.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-5 text-xl">
            <FaFacebook className="cursor-pointer hover:text-gray-300" />
            <FaTwitter className="cursor-pointer hover:text-gray-300" />
            <FaLinkedin className="cursor-pointer hover:text-gray-300" />
            <FaInstagram className="cursor-pointer hover:text-gray-300" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="flex flex-col gap-3 text-gray-200">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Our Services</h3>
          <ul className="flex flex-col gap-3 text-gray-200">
            <li>Cloud & Infrastructure</li>
            <li>Cybersecurity</li>
            <li>Web / App Development</li>
            <li>Managed IT Support</li>
            <li>Networking & Data Solutions</li>
            <li>Software Consulting</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
          <ul className="flex flex-col gap-3 text-gray-200">
            <li>Nairobi, Kenya</li>
            <li>+254 713 336 539</li>
            <li>frajayTech@gmail.com</li>
            <li>Mon – Fri: 9:00am – 5:00pm</li>
          </ul>
        </div>

      </div>

      {/* Bottom Text */}
      <div className="border-t border-white/30 mt-10 pt-4 text-center text-gray-200 text-sm">
        © {new Date().getFullYear()} frajayTech — All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
