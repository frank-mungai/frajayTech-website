import React from "react";
import { IoArrowRedoOutline } from "react-icons/io5";
import bgnImg from "../assets/bgn.png";
import { motion } from "framer-motion";
import { SlideLeft, SlideRight } from "../utility/Animation";

const Hero = () => {
  return (
    <section className="mt-5">
      <div className="container grid grid-cols-1 md:grid-cols-2 min-h-[650px] relative">

        {/* Text Section */}
        <div
          style={{ fontFamily: "var(--font-f)" }}
          className="flex flex-col justify-center ml-5 py-14 md:py-0"
        >
          <div className="text-center md:text-left space-y-6">

            <motion.h1
              variants={SlideRight(0.6)}
              initial="hidden"
              animate="visible"
              className="text-5xl lg:text-6xl font-bold leading-tight"
            >
              Empowering <span className="text-primary">Digital</span> Growth
              with <span className="text-charc">Smart IT Solutions</span>
            </motion.h1>

            <motion.p
              variants={SlideLeft(1.2)}
              initial="hidden"
              animate="visible"
              className="text-gray-600 xl:max-w-[500px]"
            >
              From cloud infrastructure to cybersecurity and custom software
              development, we help organizations of all sizes build smarter,
              faster, and more secure digital ecosystems.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={SlideRight(1.5)}
              initial="hidden"
              animate="visible"
              className="flex justify-center md:justify-start gap-6 mt-8"
            >
              <button className="bg-primary text-white flex items-center gap-2 py-3 px-6 rounded-md hover:opacity-90 duration-200">
                Explore Our Services <IoArrowRedoOutline size={20} />
              </button>

              <button className="flex items-center gap-2 border-2 border-charc px-6 py-2 rounded-md hover:bg-charc sm:pr-2 hover:text-white duration-200">
                Get a Free Quote
              </button>
            </motion.div>

          </div>
        </div>

        {/* Image Section */}
        <div className="flex justify-center items-center">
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
    </section>
  );
};

export default Hero;
