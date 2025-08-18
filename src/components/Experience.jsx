
import { EXPERIENCES } from "../constants/index.js";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <div className="pb-4 px-4 sm:px-8 md:px-16 lg:px-32">
      {/* Section Heading */}
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }} // animate when in viewport
        initial={{ opacity: 0, y: -100 }} // start hidden and above
        transition={{ duration: 0.5 }} // smooth transition
        className="my-10 sm:my-16 md:my-20 text-center text-2xl sm:text-3xl md:text-4xl font-semibold"
      >
        Experience
      </motion.h2>

      <div>
        {/* Loop through all experiences */}
        {EXPERIENCES.map((experience, index) => (
          <div
            key={index}
            className="mb-12 flex flex-wrap lg:justify-center lg:items-start"
          >
            {/* Left Column: Year */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -100 }}
              transition={{ duration: 1 }}
              className="w-full lg:w-1/4 mb-4 lg:mb-0"
            >
              <p className="text-sm sm:text-base text-stone-400 text-center lg:text-left">
                {experience.year}
              </p>
            </motion.div>

            {/* Right Column: Role, Company, Description, Technologies */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 100 }}
              transition={{ duration: 1 }}
              className="w-full max-w-xl lg:w-3/4"
            >
              {/* Role + Company */}
              <h3 className="mb-2 font-semibold text-lg sm:text-xl">
                {experience.role}{" "}
                <span className="block sm:inline text-sm text-stone-500">
                  - {experience.company}
                </span>
              </h3>

              {/* Description */}
              <p className="mb-4 text-sm sm:text-base text-stone-400 leading-relaxed">
                {experience.description}
              </p>

              {/* Technologies Used */}
              <div className="flex flex-wrap">
                {experience.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="mr-2 mb-2 rounded bg-stone-900 px-2 py-1 text-xs sm:text-sm font-medium text-stone-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
