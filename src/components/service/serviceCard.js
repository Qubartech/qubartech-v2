import React from "react";
import { motion } from "framer-motion";
import { Slide } from "react-awesome-reveal";
import BorderBeam from "@/components/magicui/border-beam";

export default function ServiceCard({ title, icon }) {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <motion.div variants={itemVariants}>
      <Slide direction="up" triggerOnce>
        <motion.div
          className="relative group bg-white dark:bg-slate-900 rounded-2xl p-8 flex flex-col items-center justify-center
            border border-gray-100 dark:border-slate-800 hover:border-mainColor dark:hover:border-blue-400
            shadow-md dark:shadow-lg hover:shadow-xl dark:hover:shadow-2xl
            transition-all duration-300 overflow-hidden h-full min-h-64"
          whileHover={{ y: -8 }}
          whileTap={{ scale: 0.98 }}
        >
          <BorderBeam size={250} duration={12} delay={0} />
          {/* Gradient background effect on hover */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-mainColor/5 to-blue-500/5
              dark:from-mainColor/10 dark:to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Animated icon container */}
          <motion.div
            className="relative mb-6 rounded-full w-20 h-20 bg-gradient-to-br from-mainColor/10 to-blue-500/10
              dark:from-mainColor/20 dark:to-blue-500/20 flex items-center justify-center border border-mainColor/20
              dark:border-blue-500/30 group-hover:border-mainColor dark:group-hover:border-blue-400
              transition-all duration-300"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            <i
              className={`fa-sharp fa-solid ${icon} text-2xl text-mainColor dark:text-blue-400
                group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors duration-300`}
            ></i>
          </motion.div>

          {/* Title */}
          <h4
            className="text-xl font-bold text-gray-900 dark:text-white text-center mb-3
              transition-colors duration-300 relative z-10"
          >
            {title}
          </h4>

          {/* Description */}
          <p
            className="text-center text-sm text-gray-600 dark:text-gray-400 leading-relaxed relative z-10
              group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors duration-300"
          >
            Delivering high-quality {title.toLowerCase()} solutions tailored to your business needs
            with cutting-edge technology and expertise.
          </p>

          {/* Accent bar */}
          <div
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r
              from-mainColor to-blue-500 w-0 group-hover:w-12 transition-all duration-300 rounded-full"
          />
        </motion.div>
      </Slide>
    </motion.div>
  );
}
