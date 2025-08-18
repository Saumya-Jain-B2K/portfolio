

import { CONTACT } from "../constants/index.js";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="border-t border-stone-900 pb-20 px-4 sm:px-8 md:px-16 lg:px-32">
      {/* Section Title */}
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }} // animate when in viewport
        initial={{ opacity: 0, y: -100 }} // start hidden and above
        transition={{ duration: 0.5 }} // smooth transition
        className="my-10 text-center text-2xl sm:text-3xl md:text-4xl font-semibold"
      >
        Get in Touch
      </motion.h2>

      {/* Contact Info Container */}
      <div className="text-center tracking-tight space-y-6">
        {/* Address Animation (slides in from left) */}
        <motion.p
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -100 }}
          transition={{ duration: 1 }}
          className="my-4 text-base sm:text-lg md:text-xl"
        >
          {CONTACT.address}
        </motion.p>

        {/* Phone Number Animation (slides in from right) */}
        <motion.p
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 100 }}
          transition={{ duration: 1 }}
          className="my-4 text-base sm:text-lg md:text-xl"
        >
          {CONTACT.phoneNo}
        </motion.p>

        {/* Email (clickable link) */}
        <a
          href={`mailto:${CONTACT.email}`} // opens email client
          className="border-b text-indigo-600 hover:text-indigo-800 transition-colors text-sm sm:text-base md:text-lg"
        >
          {CONTACT.email}
        </a>
      </div>
    </div>
  );
};

export default Contact;
