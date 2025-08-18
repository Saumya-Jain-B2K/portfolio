
import React from "react";
import logo from "../../src/assets/saumyaJain.png";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-4 px-4 sm:px-8 md:px-16 lg:px-24">
      {/* ====== Left Section: Logo ====== */}
      <div className="flex shrink-0 items-center">
        <a href="/" aria-label="Home">
          <img
            src={logo}
            className="mx-1"
            width={70}
            height={70}
            alt="Logo"
          />
        </a>
      </div>

      {/* ====== Right Section: Social Media Icons ====== */}
      <div className="flex items-center justify-center gap-4 text-xl sm:text-2xl md:text-3xl">
        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/saumya-jain-438495283"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Profile"
          className="hover:text-blue-600 transition-colors duration-300"
        >
          <FaLinkedin />
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/Saumya-Jain-B2K"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Profile"
          className="hover:text-gray-800 transition-colors duration-300"
        >
          <FaGithub />
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/my-instagram-profile"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram Profile"
          className="hover:text-pink-500 transition-colors duration-300"
        >
          <FaInstagram />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
