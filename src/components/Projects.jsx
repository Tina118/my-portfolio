import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import { Github } from "lucide-react";

import { resumeData } from "../resumeData";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };
  
  const hoverScale = {
    scale: 1.03,
    boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
    transition: { type: "spring", stiffness: 250 },
  };

const Projects = forwardRef((props, ref) => {
  const [activeTab, setActiveTab] = useState("personal");

  const projectsToDisplay =
    activeTab === "personal"
      ? resumeData.projects
      : resumeData.freelanceProjects;

  return (
    <motion.section
      id="projects"
      ref={ref}
      className="my-12 p-6 sm:p-8 bg-white rounded-2xl shadow-2xl border border-gray-100 scroll-mt-20 max-w-screen-xl mx-auto"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center border-b-4 border-blue-600 pb-4 inline-block px-4">
        Projects
      </motion.h2>

      {/* Tab Navigation */}
      <div className="flex justify-center mb-6 space-x-4 sm:space-x-6">
        <button
          onClick={() => setActiveTab("personal")}
          className={`px-4 py-2 sm:px-5 sm:py-2 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${
            activeTab === "personal"
              ? "bg-blue-600 text-white shadow-lg transform hover:scale-105"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300 transform hover:scale-105"
          }`}
        >
          Personal Projects
        </button>
        <button
          onClick={() => setActiveTab("freelance")}
          className={`px-4 py-2 sm:px-5 sm:py-2 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 ${
            activeTab === "freelance"
              ? "bg-blue-600 text-white shadow-lg transform hover:scale-105"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300 transform hover:scale-105"
          }`}
        >
          Freelance Projects
        </button>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {projectsToDisplay.map((project, index) => (
          <motion.div
            key={index}
            className="bg-gray-50 rounded-xl shadow-xl overflow-hidden group flex flex-col w-full border border-gray-200"
            variants={itemVariants}
            whileHover={hoverScale}
            transition={{ type: "spring", stiffness: 250 }}
          >
            <div className="relative overflow-hidden w-full h-32 sm:h-40 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
              <h3 className="text-lg sm:text-xl font-bold text-white text-center break-words leading-tight drop-shadow-md">
                {project.title}
              </h3>
            </div>
            <div className="p-4 sm:p-5 flex flex-col flex-grow">
              <p className="text-sm text-gray-700 mb-3 leading-relaxed flex-grow">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-blue-100 text-blue-800 text-xs sm:text-sm font-medium px-2 py-1 rounded-full border border-blue-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center mt-2 w-full">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-300 font-semibold group-hover:underline text-sm sm:text-base"
                  >
                    Live Demo{" "}
                    <span className="ml-1 text-base sm:text-lg transform group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-700 hover:text-gray-900 transition-colors duration-300 font-semibold text-sm sm:text-base"
                  >
                    GitHub <Github size={16} className="ml-1 sm:ml-2" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
});

export default Projects;
