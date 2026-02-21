import React from "react";
import { motion } from "framer-motion";

const SkillsSection = () => {
  const skillsCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", level: 95, icon: "💎" },
        { name: "CSS3", level: 90, icon: "🎨" },
        { name: "JavaScript", level: 85, icon: "⚡" },
        { name: "React", level: 80, icon: "🔮" },
        { name: "Tailwind", level: 85, icon: "🌀" },
      ],
      color: "from-blue-500 to-cyan-400",
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 75, icon: "🟢" },
        { name: "Express", level: 70, icon: "🚀" },
        { name: "MongoDB", level: 65, icon: "🍃" },
        { name: "SQL", level: 70, icon: "🗃️" },
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Other",
      skills: [
        { name: "Git", level: 80, icon: "🔀" },
        { name: "C++", level: 75, icon: "🖥️" },
        { name: "UI/UX", level: 70, icon: "✨" },
        { name: "Algorithms", level: 75, icon: "🧠" },
      ],
      color: "from-orange-500 to-yellow-400",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-8 lg:px-16 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Skills
            </span>{" "}
            & Expertise
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I work with on a daily basis
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-cyan-400/30 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div
                className={`w-12 h-12 rounded-lg mb-4 flex items-center justify-center bg-gradient-to-r ${category.color} text-white text-xl`}
              >
                {category.skills[0].icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center">
                        <span className="text-gray-300 mr-2">{skill.icon}</span>
                        <span className="text-gray-300 font-medium group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm text-cyan-400 font-bold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: index * 0.1 + 0.3 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[
            "HTML5",
            "CSS3",
            "JavaScript",
            "React",
            "Node.js",
            "Express",
            "MongoDB",
            "Tailwind",
            "Git",
            "C++",
            "Figma",
            "VS Code",
          ].map((tech, index) => (
            <motion.div
              key={tech}
              className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-4 flex flex-col items-center justify-center border border-gray-700 hover:border-cyan-400/30 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 mb-2 flex items-center justify-center text-3xl">
                {tech === "HTML5" && <span className="text-orange-500">🅷</span>}
                {tech === "CSS3" && <span className="text-blue-500">🅲</span>}
                {tech === "JavaScript" && (
                  <span className="text-yellow-400">🅹</span>
                )}
                {tech === "React" && <span className="text-cyan-400">Ⓡ</span>}
                {tech === "Node.js" && (
                  <span className="text-green-500">🅽</span>
                )}
                {tech === "Express" && <span className="text-gray-300">Ⓔ</span>}
                {tech === "MongoDB" && (
                  <span className="text-green-400">Ⓜ</span>
                )}
                {tech === "Tailwind" && (
                  <span className="text-cyan-300">Ⓣ</span>
                )}
                {tech === "Git" && <span className="text-orange-600">Ⓖ</span>}
                {tech === "C++" && <span className="text-blue-400">Ⓒ</span>}
                {tech === "Figma" && <span className="text-purple-500">Ⓕ</span>}
                {tech === "VS Code" && <span className="text-blue-400">Ⓥ</span>}
              </div>
              <span className="text-gray-300 text-sm font-medium">{tech}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
