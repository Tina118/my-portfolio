import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code,
} from "lucide-react";

import { resumeData } from "../resumeData";

const Navbar = ({ sectionRefs }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavLinkClick = (sectionId) => {
    setIsOpen(false);
    const ref = sectionRefs[sectionId];
    if (ref && ref.current) {
      setTimeout(() => {
        ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-white bg-opacity-95 shadow-lg backdrop-blur-md">
      <div className="flex justify-between items-center w-full px-4 sm:px-6 lg:px-8 py-4">
        <a
          href="#hero"
          className="flex items-center text-blue-700 hover:text-blue-900 transition duration-300 transform hover:scale-105"
          onClick={() => handleNavLinkClick("hero")}
        >
          <Code size={36} className="text-blue-700 mr-2 flex-shrink-0" />
          <span className="text-2xl sm:text-3xl font-extrabold flex-grow-0">
            {resumeData.name.split(" ")[0]}
          </span>
        </a>
        <div className="hidden md:flex flex-grow justify-end space-x-6 lg:space-x-8">
          {[
            "About",
            "Experience",
            "Projects",
            // "Coding Profiles",
            "Skills",
            "Certifications",
          ].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
              onClick={() =>
                handleNavLinkClick(item.toLowerCase().replace(/\s/g, "-"))
              }
              className="text-base lg:text-lg text-gray-800 hover:text-blue-700 transition duration-300 font-semibold whitespace-nowrap"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-800 focus:outline-none p-2"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              ></path>
            </svg>
          </button>
        </div>
      </div>
      <motion.div
        initial={false}
        animate={isOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, height: "auto" },
          closed: { opacity: 0, height: 0 },
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden bg-white overflow-hidden shadow-xl"
      >
        <div className="flex flex-col items-center py-4 space-y-4">
          {[
            "About",
            "Experience",
            "Projects",
            // "Coding Profiles",
            "Skills",
            "Certifications",
          ].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
              onClick={() =>
                handleNavLinkClick(item.toLowerCase().replace(/\s/g, "-"))
              }
              className="text-lg py-2 text-gray-800 hover:text-blue-700 transition duration-300 font-medium"
            >
              {item}
            </a>
          ))}
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
