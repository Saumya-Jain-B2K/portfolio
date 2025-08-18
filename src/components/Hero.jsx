
import React from "react";
import profilePic from "../../src/assets/saumyaJainProfile.jpg";
import { HERO_CONTENT } from "../constants";
import { motion } from "framer-motion";

// ====== Animation Variants for Parent (container) ======
const containerVariants = {
  hidden: { opacity: 0, x: -100 }, // start off-screen left
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.5, // animate children one after another
    },
  },
};

// ====== Animation Variants for Child Elements ======
const childVariants = {
  hidden: { opacity: 0, x: -100 }, // start hidden + shifted left
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
};

const Hero = () => {
  return (
    <div className="pb-10 lg:mb-36 px-4 sm:px-8 md:px-16">
      {/* Flex container: stacks on mobile, side-by-side on large screens */}
      <div className="flex flex-wrap lg:flex-row-reverse items-center">
        
        {/* ====== Profile Image Section ====== */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <motion.img
            src={profilePic}
            alt="Profile Picture"
            width={400}
            height={400}
            initial={{ x: 100, opacity: 0 }} // start off-screen right
            animate={{ x: 0, opacity: 1 }} // slide in with fade
            transition={{ duration: 1, delay: 1.5 }}
            className="border border-indigo-800 rounded-3xl max-w-[250px] sm:max-w-[300px] md:max-w-[350px] lg:max-w-[400px] xl:max-w-[450px] object-cover"
          />
        </div>

        {/* ====== Text Content Section ====== */}
        <div className="w-full lg:w-1/2 mt-10 lg:mt-0">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Name */}
            <motion.h2
              variants={childVariants}
              className="pb-2 text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight"
            >
              Saumya Jain
            </motion.h2>

            {/* Role / Title */}
            <motion.span
              variants={childVariants}
              className="bg-gradient-to-r from-purple-400 to-indigo-400 drop-shadow-md bg-clip-text text-2xl sm:text-3xl md:text-4xl tracking-tight text-transparent"
            >
              Full Stack Developer
            </motion.span>

            {/* Description */}
            <motion.p
              variants={childVariants}
              className="my-4 max-w-lg py-4 text-base sm:text-lg md:text-xl leading-relaxed tracking-tight text-white"
            >
              {HERO_CONTENT}
            </motion.p>

            {/* Resume Button */}
            <motion.a
              variants={childVariants}
              href="/SaumyaJainResume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="bg-white rounded-full px-6 py-3 text-sm sm:text-base font-medium text-stone-900 shadow-md hover:shadow-lg hover:bg-indigo-50 transition"
            >
              Download Resume
            </motion.a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
