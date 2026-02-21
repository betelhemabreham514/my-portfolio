import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaUserTie } from "react-icons/fa";

function Education() {
  const educationData = [
    {
      year: "2010 - 2018",
      title: "Elementary School - Amanuel Kutir 3 General School",
      description:
        "My educational journey began at Amanuel Kutir 3 General School where I laid the foundation of my academic path. These years shaped my curiosity and love for learning.",
      icon: <FaGraduationCap className="text-2xl" />,
    },
    {
      year: "2018 - 2022",
      title: "High School & Preparatory - Amanuel High & Preparatory School",
      description:
        "From grades 9 to 12, I studied at Amanuel High and Preparatory School. This is where I discovered my interest in technology and began building the discipline to pursue my dreams.",
      icon: <FaGraduationCap className="text-2xl" />,
    },
    {
      year: "2022 - Present",
      title: "BSc in Information Technology - Woldia University",
      description:
        "Currently a second-year student at Woldia University, diving deep into Internet Programming, algorithms in C++, and mastering the core front-end tools—HTML, CSS, and JavaScript.",
      icon: <FaGraduationCap className="text-2xl" />,
    },
  ];

  const experienceData = [
    {
      year: "2022 - Present",
      title: "Community Support & Volunteering",
      description:
        "I actively contribute to my family and local community. I believe that true success means supporting others while growing myself—whether through mentorship, digital support, or simply lending a helping hand.",
      icon: <FaUserTie className="text-2xl" />,
    },
    {
      year: "Ongoing",
      title: "Self-Learning & Web Projects",
      description:
        "Beyond university courses, I continuously work on personal front-end projects to sharpen my skills and creativity. I am preparing to become a Full Stack Developer and a thoughtful, human-centered problem solver.",
      icon: <FaUserTie className="text-2xl" />,
    },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      className="min-h-screen py-16 sm:py-24 px-4 sm:px-8 lg:px-16 relative overflow-hidden bg-bg-color"
      id="education"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-main-color opacity-10 blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 rounded-full bg-main-color opacity-10 blur-3xl"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold">
            My <span className="text-main-color">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-main-color mx-auto mt-4"></div>
          <p className="text-lg text-gray-300 mt-6 max-w-2xl mx-auto">
            The path I've walked and the experiences I've gathered
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Education Column */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-second-bg-color/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
              <div className="flex items-center mb-8">
                <div className="p-3 bg-main-color rounded-full mr-4">
                  <FaGraduationCap className="text-2xl text-bg-color" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold">Education</h3>
              </div>

              <div className="relative border-l-2 border-main-color pl-8 space-y-8">
                {educationData.map((item, index) => (
                  <motion.div
                    key={index}
                    className="relative"
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                  >
                    <div className="absolute -left-10 top-0 w-6 h-6 bg-main-color rounded-full flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div className="bg-bg-color rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <div className="text-main-color text-sm font-medium mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                      <p className="text-gray-300">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Experience Column */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-second-bg-color/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
              <div className="flex items-center mb-8">
                <div className="p-3 bg-main-color rounded-full mr-4">
                  <FaUserTie className="text-2xl text-bg-color" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold">Experience</h3>
              </div>

              <div className="relative border-l-2 border-main-color pl-8 space-y-8">
                {experienceData.map((item, index) => (
                  <motion.div
                    key={index}
                    className="relative"
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                  >
                    <div className="absolute -left-10 top-0 w-6 h-6 bg-main-color rounded-full flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div className="bg-bg-color rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <div className="text-main-color text-sm font-medium mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                      <p className="text-gray-300">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Education;
