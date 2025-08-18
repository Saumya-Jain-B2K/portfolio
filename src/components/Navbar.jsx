import React from 'react'
import logo from "../../src/assets/saumyaJain.png";
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Navbar = () => {
  return (
    <nav className='flex items-center justify-between py-4'>
        <div className='flex shrink-0 items-center'>
            <a href="/" aria-label='Home'>
            <img src={logo} className='mx-1' width={70} height={0} alt='Logo' />
            </a>
        </div>
        <div className='m-8 flex items-center justify-center gap-4 text-2xl'>
            <a 
            href="https://www.linkedin.com/in/saumya-jain-438495283"
            target='_blank'
            rel='noopener noreferrer'
            aria-label='LinkedIn Profile'
            >
                <FaLinkedin />
            </a>

            <a 
            href="https://github.com/Saumya-Jain-B2K"
            target='_blank'
            rel='noopener noreferrer'
            aria-label='GitHub Profile'
            >
                <FaGithub />
            </a>

            <a 
            href="https://www.instagram.com/my-instagram-profile"
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Instagram Profile'
            >
                <FaInstagram />
            </a>

        </div>
    </nav>
  )
}

export default Navbar
