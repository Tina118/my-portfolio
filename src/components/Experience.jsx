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

const Experience = forwardRef((props, ref) => {
  return (
    <motion.section
      id="experience"
      ref={ref}
      className="my-12 p-4 sm:p-6 md:p-8 bg-white rounded-2xl shadow-2xl border border-gray-100 scroll-mt-20 max-w-screen-xl mx-auto"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center border-b-4 border-blue-600 pb-4 inline-block px-4">
        Experience
      </motion.h2>
      <div className="relative pl-0 md:pl-8 lg:pl-16 -mx-2 sm:mx-0">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-300 ml-0 md:ml-4 lg:ml-8"></div>

        {resumeData.experience.map((exp, index) => (
          <div key={index} className="flex items-start mb-8 last:mb-0">
            <div className="w-8 h-8 rounded-full bg-blue-600 border-4 border-white z-10 flex-shrink-0 -ml-4 md:-ml-8 lg:-ml-[2.8rem] relative flex items-center justify-center">
              <span className="text-white font-bold text-sm">{index + 1}</span>
            </div>

            <motion.div
              className="p-4 sm:p-5 bg-blue-50 rounded-lg shadow-xl relative z-10 w-full ml-4 border border-blue-200"
              variants={itemVariants}
              whileHover={{
                scale: 1.01,
                boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="text-lg sm:text-xl font-bold text-blue-700 mb-1">
                {exp.role}
              </h3>
              <p className="text-sm sm:text-base text-gray-800 mb-1 font-medium">
                {exp.company}
              </p>
              <p className="text-xs text-gray-600 mb-3">
                {exp.duration}
              </p>
              <ul className="list-disc space-y-1 text-gray-700 text-sm pl-6">
                {exp.description.map((item, i) => (
                  <li key={i} className="pl-2">{item}</li>
                ))}
              </ul>
              {exp.achievements && exp.achievements.length > 0 && (
                <div className="mt-4 border-t border-gray-200 pt-3">
                  <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-2">
                    Key Achievements:
                  </h4>
                  <ul className="list-disc space-y-1 text-blue-600 font-medium text-sm pl-6">
                    {exp.achievements.map((item, i) => (
                      <li key={i} className="pl-2">{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>
        ))}
      </div>
    </motion.section>
  );
});

export default Experience;
