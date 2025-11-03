import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Code } from "lucide-react";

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

const CodingProfiles = forwardRef((props, ref) => {
  return (
    <motion.section
      id="coding-profiles"
      ref={ref}
      className="my-12 p-6 sm:p-8 bg-white rounded-2xl shadow-2xl border border-gray-100 scroll-mt-20 max-w-screen-xl mx-auto"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center border-b-4 border-blue-600 pb-4 inline-block px-4">
        Coding Profiles
      </motion.h2>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
        variants={containerVariants}
      >
        {resumeData.codingProfiles.map((profile, index) => (
          <motion.a
            key={index}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center bg-blue-600 text-white rounded-full px-4 py-2 sm:py-3 shadow-lg hover:bg-blue-700 transition-all duration-300 font-medium text-sm sm:text-base transform hover:-translate-y-2 cursor-pointer w-full"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Code size={18} className="mr-2" /> {profile.name}
          </motion.a>
        ))}
      </motion.div>
    </motion.section>
  );
});

export default CodingProfiles;
