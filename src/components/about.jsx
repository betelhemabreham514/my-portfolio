import React from "react";
import { motion } from "framer-motion";
import img from "../images/Bety.png";

function About() {
  const skills = [
    { name: "HTML/CSS", level: 90, color: "from-orange-500 to-pink-500" },
    { name: "JavaScript", level: 80, color: "from-yellow-400 to-yellow-600" },
    { name: "React", level: 75, color: "from-blue-400 to-cyan-500" },
    { name: "C++", level: 70, color: "from-purple-500 to-indigo-600" },
    { name: "UI/UX", level: 65, color: "from-pink-500 to-rose-500" },
    { name: "Algorithms", level: 75, color: "from-emerald-400 to-teal-600" },
  ];

  return (
    <section
      className="min-h-screen py-16 sm:py-24 px-4 sm:px-8 lg:px-16 relative overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900"
      id="about"
    >
      {/* Animated floating particles */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-main-color opacity-20"
            style={{
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, (Math.random() - 0.5) * 100],
              x: [0, (Math.random() - 0.5) * 100],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* Glowing blobs */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <motion.div
          className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-main-color opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full bg-purple-500 opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 5,
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-main-color to-purple-500">Me</span>
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-main-color to-purple-500 mx-auto mt-4"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          />
          <motion.p
            className="text-lg text-gray-300 mt-6 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Get to know more about who I am and what I do
          </motion.p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Image section */}
          <motion.div
            className="relative w-64 h-64 sm:w-80 sm:h-80 flex justify-center items-center"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-main-color shadow-2xl group">
              <img
                src={img}
                alt="Betelhem"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-main-color/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <motion.div
              className="absolute -inset-4 border-4 border-t-transparent border-b-transparent border-l-main-color border-r-main-color rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute -inset-8 border-4 border-t-transparent border-b-transparent border-l-purple-500 border-r-purple-500 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 1 }}
            />
          </motion.div>

          {/* Content section */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-gray-700/50 hover:border-main-color/30 transition-all duration-500">
              <h3 className="text-2xl sm:text-3xl font-bold mb-6">
                System <span className="text-transparent bg-clip-text bg-gradient-to-r from-main-color to-purple-500">Developer</span> & IT
                Student
              </h3>

              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                I'm Betelhem Abreham, a passionate second-year IT student
                specializing in front-end development with aspirations to become
                a Full Stack Developer. I believe in creating technology that
                not only functions flawlessly but also makes a positive impact
                on people's lives.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <p className="text-gray-300 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-main-color mr-2"></span>
                    <span className="font-medium">Name:</span>
                    <span className="ml-2">Betelhem Abreham</span>
                  </p>
                  <p className="text-gray-300 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-main-color mr-2"></span>
                    <span className="font-medium">Email:</span>
                    <span className="ml-2">example@email.com</span>
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-gray-300 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-main-color mr-2"></span>
                    <span className="font-medium">Education:</span>
                    <span className="ml-2">Information Technology</span>
                  </p>
                  <p className="text-gray-300 flex items-center">
                    <span className="w-2 h-2 rounded-full bg-main-color mr-2"></span>
                    <span className="font-medium">From:</span>
                    <span className="ml-2">Ethiopia</span>
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-xl font-bold mb-4">My Skills</h4>
                <div className="space-y-4">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                        <span className="text-main-color font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
                        <motion.div
                          className={`h-2.5 rounded-full bg-gradient-to-r ${skill.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1.5, delay: 0.5, type: "spring" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <motion.a
                href="#"
                className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-main-color to-purple-600 text-white rounded-full font-medium hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Download CV</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;