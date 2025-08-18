
import { motion } from "framer-motion";
import { RiReactjsLine } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiExpress, SiPython, SiHtml5, SiCss3, SiJavascript, SiBootstrap, SiTailwindcss } from "react-icons/si";

// Animation Variants
const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

export default function Technologies() {
  return (
    <div className="border-b border-neutral-800 pb-24">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center text-4xl font-bold text-white"
      >
        Technologies
      </motion.h2>

      {/* Icons Container */}
      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1.5 }}
        className="flex flex-wrap justify-center gap-6 sm:gap-8"
      >
        {/* React */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(2.5)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <RiReactjsLine className="text-5xl sm:text-6xl md:text-7xl text-cyan-400" />
        </motion.div>

        {/* Next.js */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(3)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <TbBrandNextjs className="text-5xl sm:text-6xl md:text-7xl text-white" />
        </motion.div>

        {/* Node.js */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(3.5)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <FaNodeJs className="text-5xl sm:text-6xl md:text-7xl text-green-500" />
        </motion.div>

        {/* Express */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(4)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <SiExpress className="text-5xl sm:text-6xl md:text-7xl text-gray-300" />
        </motion.div>

        {/* MongoDB */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(4.5)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <SiMongodb className="text-5xl sm:text-6xl md:text-7xl text-green-400" />
        </motion.div>

        {/* Python */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(5)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <SiPython className="text-5xl sm:text-6xl md:text-7xl text-yellow-400" />
        </motion.div>

        {/* HTML */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(5.5)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <SiHtml5 className="text-5xl sm:text-6xl md:text-7xl text-orange-500" />
        </motion.div>

        {/* CSS */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(6)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <SiCss3 className="text-5xl sm:text-6xl md:text-7xl text-blue-500" />
        </motion.div>

        {/* JavaScript */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(6.5)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <SiJavascript className="text-5xl sm:text-6xl md:text-7xl text-yellow-300" />
        </motion.div>

        {/* Bootstrap */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(7)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <SiBootstrap className="text-5xl sm:text-6xl md:text-7xl text-purple-500" />
        </motion.div>

        {/* TailwindCSS */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={iconVariants(7.5)}
          className="p-2 sm:p-4 flex justify-center w-1/2 sm:w-1/3 md:w-1/4 lg:w-auto"
        >
          <SiTailwindcss className="text-5xl sm:text-6xl md:text-7xl text-cyan-300" />
        </motion.div>
      </motion.div>
    </div>
  );
}
