import React from "react";
import { motion } from "framer-motion";
import img from "../images/Bety.png";
import About from "../components/about";
import Education from "./education";
import Skills from "./skills";
import Contact from "./contact";
import Gallery from "./images";

function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      },
    },
  };

  const floatingVariants = {
    float: {
      y: [0, -20, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section
        className="min-h-screen w-full flex items-center justify-center px-4 sm:px-8 lg:px-16 relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
        id="home"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-main-color opacity-10 blur-3xl"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.15, 0.1]
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-1/3 right-1/3 w-80 h-80 rounded-full bg-purple-500 opacity-10 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-stripes.png')] opacity-10" />
        </div>

        <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10 py-20">
          {/* Content */}
          <motion.div
            className="max-w-2xl z-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight text-white"
              variants={itemVariants}
            >
              Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-main-color to-purple-500">Welcome</span>
            </motion.h1>

            <motion.h2
              className="text-4xl sm:text-5xl md:text-6xl font-bold mt-4 text-white"
              variants={itemVariants}
            >
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-main-color to-cyan-400">Betelhem Abreham</span>
            </motion.h2>

            <motion.div className="mt-8" variants={itemVariants}>
              <div className="flex items-center">
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-main-color to-purple-500 inline-block">
                  System Developer
                </h3>
                <motion.div 
                  className="ml-4 w-3 h-3 rounded-full bg-main-color"
                  animate={{ 
                    opacity: [0.2, 1, 0.2],
                    scale: [0.8, 1.2, 0.8]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                />
              </div>
              <div className="w-full h-1 bg-gradient-to-r from-main-color to-purple-500 mt-2 rounded-full" />
            </motion.div>

            <motion.p
              className="text-xl sm:text-2xl mt-8 text-gray-300 leading-relaxed max-w-3xl"
              variants={itemVariants}
            >
              Passionate IT student specializing in front-end development with
              aspirations to become a Full Stack Developer. I create immersive
              digital experiences that are both beautiful and functional.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-6 mt-12"
              variants={itemVariants}
            >
              <motion.a
                href="#contact"
                className="px-10 py-4 bg-gradient-to-r from-main-color to-purple-600 text-white rounded-full font-semibold hover:shadow-xl hover:shadow-main-color/30 transition-all duration-300 relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">Hire Me</span>
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-main-color opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>
              
              <motion.a
                href="https://t.me/casopia1"
                className="px-10 py-4 border-2 border-main-color text-main-color rounded-full font-semibold hover:bg-main-color hover:text-white transition-all duration-300 relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">Let's Talk</span>
                <span className="absolute inset-0 bg-main-color opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </motion.a>
            </motion.div>

            <motion.div
              className="flex space-x-6 mt-16"
              variants={itemVariants}
            >
              {[
                { name: "github", icon: "fab fa-github" },
                { name: "linkedin", icon: "fab fa-linkedin-in" },
                { name: "twitter", icon: "fab fa-twitter" },
                { name: "instagram", icon: "fab fa-instagram" }
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-main-color hover:text-white transition-all duration-300 group relative overflow-hidden"
                  aria-label={social.name}
                  whileHover={{ y: -5 }}
                >
                  <i className={`${social.icon} text-xl z-10`} />
                  <span className="absolute inset-0 bg-main-color opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

         
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border-4 border-main-color/30 overflow-hidden shadow-2xl group">
              <img
                src={img}
                alt="Betelhem"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-main-color opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
            </div>
            
            {/* Glowing effects */}
            <div className="absolute -z-10 w-full h-full rounded-full border-4 border-main-color opacity-20 top-4 left-4 group-hover:opacity-30 transition-opacity duration-500" />
            <div className="absolute -z-20 w-full h-full rounded-full border-4 border-main-color opacity-10 top-8 left-8 group-hover:opacity-20 transition-opacity duration-700" />

            {/* Floating elements */}
            <motion.div 
              className="absolute -bottom-8 -left-8 w-20 h-20 rounded-full bg-main-color opacity-20 blur-xl"
              animate={{
                x: [0, -10, 0],
                y: [0, 15, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-purple-500 opacity-20 blur-xl"
              animate={{
                x: [0, 10, 0],
                y: [0, -15, 0]
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Tech stack floating tags */}
            <motion.div 
              className="absolute -left-10 top-1/4 bg-gray-800 px-4 py-2 rounded-full shadow-lg border border-gray-700"
              initial={{ x: -20, opacity: 0 }}
              animate={{ 
                x: 0,
                opacity: 1,
                y: [0, -10, 0]
              }}
              transition={{
                delay: 1.2,
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <span className="text-sm font-medium text-main-color">React</span>
            </motion.div>
            
            <motion.div 
              className="absolute -right-10 bottom-1/4 bg-gray-800 px-4 py-2 rounded-full shadow-lg border border-gray-700"
              initial={{ x: 20, opacity: 0 }}
              animate={{ 
                x: 0,
                opacity: 1,
                y: [0, 10, 0]
              }}
              transition={{
                delay: 1.5,
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <span className="text-sm font-medium text-purple-400">JavaScript</span>
            </motion.div>
          
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: [0, 1, 0],
            y: [0, 10, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Other sections */}
      <About />
      <Education />
      <Skills />
      <Contact />
      <Gallery />
    </div>
  );
}

export default Home;