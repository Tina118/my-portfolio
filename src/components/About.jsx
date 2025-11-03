import { forwardRef } from "react";
import { motion } from "framer-motion";

import { resumeData } from "../resumeData";

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

const About = forwardRef((props, ref) => {
    return (
      <motion.section
        id="about"
        ref={ref}
        className="my-12 p-6 sm:p-8 bg-white rounded-2xl shadow-2xl border border-gray-100 scroll-mt-20 max-w-screen-xl mx-auto"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center border-b-4 border-blue-600 pb-4 inline-block px-4">
          About Me
        </motion.h2>
        <motion.p
          className="text-sm text-gray-700 leading-relaxed w-full"
          variants={itemVariants}
        >
          {resumeData.summary}
        </motion.p>
      </motion.section>
    );
  });

export default About