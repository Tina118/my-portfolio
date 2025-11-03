import { forwardRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Linkedin, Github, Mail } from "lucide-react";

import { resumeData } from "../resumeData";

const hoverScale = {
  scale: 1.03,
  boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
  transition: { type: "spring", stiffness: 250 },
};

const Hero = forwardRef((props, ref) => {
  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-700 to-indigo-900 text-white px-6 py-20 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="text-center relative z-10 max-w-6xl mx-auto"
      >
        <div className="relative mb-8">
          <motion.img
            src="https://placehold.co/200x200/5C7AEA/FFFFFF?text=TS"
            alt="Tina Shah"
            className="rounded-full w-40 h-40 md:w-48 md:h-48 mx-auto object-cover border-4 border-blue-300 shadow-2xl transform hover:scale-105 transition-transform duration-300"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          />
          <motion.span
            className="absolute -bottom-2 -right-2 bg-green-500 rounded-full w-10 h-10 flex items-center justify-center border-4 border-white text-white text-xl font-bold"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.1 }}
          >
            <CheckCircle size={24} className="text-white" />
          </motion.span>
        </div>

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-lg"
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Hi, I'm <span className="text-blue-200">{resumeData.name}</span>{" "}
        </motion.h1>
        <motion.p
          className="text-base sm:text-lg md:text-xl font-light mb-8 max-w-4xl mx-auto tracking-wide text-blue-100"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          A{" "}
          <span className="font-semibold text-blue-50">
            Software Development Engineer
          </span>{" "}
          building intuitive and impactful web experiences.
        </motion.p>

        <motion.div
          className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-8 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.9 }}
        >
          <motion.a
            href={resumeData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-full px-6 py-3 sm:px-8 sm:py-4 transition-all duration-300 shadow-lg backdrop-blur-sm transform hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50 text-base sm:text-lg font-semibold"
            whileHover={hoverScale}
          >
            <Linkedin className="mr-3" size={20} /> LinkedIn
          </motion.a>
          <motion.a
            href={resumeData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-full px-6 py-3 sm:px-8 sm:py-4 transition-all duration-300 shadow-lg backdrop-blur-sm transform hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50 text-base sm:text-lg font-semibold"
            whileHover={hoverScale}
          >
            <Github className="mr-3" size={20} /> GitHub
          </motion.a>
          <motion.a
            href={`mailto:${resumeData.contact.email}`}
            className="flex items-center bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-full px-6 py-3 sm:px-8 sm:py-4 transition-all duration-300 shadow-lg backdrop-blur-sm transform hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50 text-base sm:text-lg font-semibold"
            whileHover={hoverScale}
          >
            <Mail size={20} className="mr-2" /> Email
          </motion.a>
        </motion.div>
      </motion.div>
      <motion.div
        className="absolute top-1/4 left-1/4 w-40 h-40 bg-blue-300 opacity-30 rounded-full filter blur-3xl"
        animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-purple-300 opacity-30 rounded-full filter blur-3xl"
        animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      ></motion.div>
    </section>
  );
});

export default Hero;
