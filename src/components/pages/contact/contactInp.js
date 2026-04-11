import React from "react";
import { motion } from "framer-motion";
import { Fade } from "react-awesome-reveal";

export default function ContactInp({ delay, type, placeholder, ...rest }) {
  return (
    <Fade up delay={delay}>
      <motion.input
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 shadow-sm focus:ring-2 focus:ring-mainColor focus:border-transparent transition-all duration-200"
        whileFocus={{ scale: 1.02 }}
        {...rest}
      />
    </Fade>
  );
}
