import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Award } from "lucide-react";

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

const Certifications =forwardRef((props, ref) => {
  return (
    <motion.section
      id="certifications"
      ref={ref}
      className="my-12 p-6 sm:p-8 bg-white rounded-2xl shadow-2xl border border-gray-100 scroll-mt-20 max-w-screen-xl mx-auto"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center border-b-4 border-blue-600 pb-4 inline-block px-4">
        Certifications
      </motion.h2>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
        variants={containerVariants}
      >
        {resumeData.certifications.map((cert, index) => (
          <motion.div
            key={index}
            className="bg-blue-50 rounded-xl shadow-xl p-4 sm:p-5 flex items-start space-x-3 w-full border border-blue-200"
            variants={itemVariants}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Award size={28} className="text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-blue-700 mb-1 leading-tight">
                {cert.name}
              </h3>
              <p className="text-sm text-gray-700">
                {cert.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
});

export default Certifications
