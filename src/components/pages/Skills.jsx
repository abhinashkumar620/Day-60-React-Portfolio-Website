import React from "react";
import { motion } from "framer-motion";
import SectionAni from "./SectionAni";

const skills = [
  { title: "HTML", level: 90 },
  { title: "CSS / Tailwind", level: 70 },
  { title: "JavaScript", level: 70 },
  { title: "React.js", level: 75 },
  { title: "Node.js", level: 50 },
  { title: "Express.js", level: 60 },
  { title: "MongoDB", level: 50 },
  { title: "Python", level: 50 },
  { title: "AWS Cloud", level: 30 },
];

const Skills = () => {
  return (
    <div className="min-h-screen bg-slate-900  text-white py-20 flex justify-center w-full flex-col">
      <div className="w-11/12 max-w-8md mx-auto">

        <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-4">
          My <span className="text-sky-400">Skills</span>
        </h2>

        <p className="text-gray-300 text-center max-w-xl mx-auto text-sm md:text-lg mb-10">
          I focus on building clean, responsive, and interactive applications using modern tech.
        </p>

        <div className="
          grid 
          grid-cols-2 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-3 
          gap-4 sm:gap-6
        ">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="bg-slate-800/50 backdrop-blur-md p-4 rounded-xl 
              border border-slate-700 shadow-lg 
              hover:border-sky-400 transition duration-300"
            >
              <div className="flex justify-between mb-1">
                <h3 className="text-sm md:text-lg font-semibold text-sky-300">
                  {skill.title}
                </h3>
                <span className="text-gray-200 text-xs md:text-sm">
                  {skill.level}%
                </span>
              </div>

              <div className="w-full h-2 md:h-3 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.2 }}
                  className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 rounded-full shadow-md"
                ></motion.div>
              </div>
            </div>
          ))}
        </div>

        <SectionAni/>
      </div>
      
    </div>
  );
};

export default Skills;
