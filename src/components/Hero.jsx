import React from 'react'
import profilePic from "../../src/assets/saumyaJainProfile.jpg";
import {HERO_CONTENT} from "../constants"
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {opacity: 0, x: -100},
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.5,
    }
  }
}

const childVariants = {
  hidden: {
    opacity: 0,
    x: -100,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
    },
  }
}

const Hero = () => {
  return (
    <div className='pb-4 lg:mb-36'>
      <div className='flex flex-wrap lg:flex-row-reverse'>
        <div className='w-full lg:w-1/2'>
            <div className='flex justify-center lg:p-8'>
                <motion.img 
                src={profilePic} 
                alt="Profile Picture"
                width={450}
                height={450}
                initial={{x: 100, opacity: 0}}
                animate={{x:0, opacity: 1}}
                transition={{duration: 1, delay: 1.5}} 
                className='border border-indigo-800 rounded-3xl'/>
            </div>
        </div>
        <div className='w-full lg:w-1/2'>
            <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className='flex flex-col items-center lg:items-start mt-10'>
                <motion.h2 
                variants={childVariants}
                className='pb-2 text-4xl tracking-tighter lg:text-8xl'>Saumya Jain</motion.h2>
                <motion.span 
                variants={childVariants}
                className='bg-gradient-to-r from-purple-400 to-indigo-400 drop-shadow-md bg-clip-text text-3xl tracking-tight text-transparent'>Full Stack Developer</motion.span>
                <motion.p 
                variants={childVariants}
                className='my-2 max-w-lg py-6 text-xl leading-relaxed tracking-tighter'>
                    {HERO_CONTENT}
                </motion.p>
                <motion.a 
                variants={childVariants}
                href="/SaumyaJainResume.pdf" 
                target='_blank' 
                rel='noopener noreferrer' 
                download 
                className='bg-white rounded-full p-4 text-sm text-indigo-900'>
                    Download Resume
                </motion.a>
            </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Hero
