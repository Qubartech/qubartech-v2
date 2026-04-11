import React from "react";
import { motion } from "framer-motion";
import { Fade } from "react-awesome-reveal";

function SocialContact({ link, name, icon, delay }) {
  return (
    <Fade up delay={delay}>
      <motion.li
        whileHover={{ x: 4 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <a
          href={link}
          target="_blank"
          className="flex items-center gap-4 p-4 text-base font-semibold text-gray-900 dark:text-white rounded-xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600 hover:border-mainColor dark:hover:border-blue-400 shadow-sm hover:shadow-md transition-all duration-300 group"
          rel="noreferrer"
        >
          <i
            className={`${icon} text-lg text-mainColor dark:text-blue-400 group-hover:scale-110 transition-transform`}
          ></i>
          <span className="flex-1 capitalize">{name}</span>
          <i className="fa-solid fa-arrow-right text-sm opacity-0 group-hover:opacity-100 transform group-hover:translate-x-1 transition-all"></i>
        </a>
      </motion.li>
    </Fade>
  );
}

export default SocialContact;
