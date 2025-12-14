import { motion } from "framer-motion";
import Image from "next/image";
import { Fragment, useState } from "react";
import { Slide } from "react-awesome-reveal";
import FaqImg from "../../assets/images/png/faq.png";
import faqList from "./faqlist";

export default function Questions() {
  const [open, setOpen] = useState(0);

  const handleOpen = (value) => {
    setOpen(open === value ? 0 : value);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <Fragment>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {faqList.map((faq, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Slide direction="up" triggerOnce>
                <motion.div
                  className="group bg-white dark:bg-transparent px-6 md:px-8 py-5 my-3 rounded-xl 
                    shadow-md dark:shadow-lg border border-gray-100 dark:border-gray-700 
                    hover:shadow-lg dark:hover:shadow-xl transition-all duration-300
                    cursor-pointer overflow-hidden relative"
                  onClick={() => handleOpen(idx + 1)}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  {/* Accent bar */}
                  <div
                    className="absolute left-0 top-0 min-h-[700px] w-1 bg-gradient-to-b from-mainColor to-blue-500
                      transform origin-top transition-transform duration-300"
                    style={{
                      transform:
                        open === idx + 1 ? "scaleY(1)" : "scaleY(0.3)",
                    }}
                  />

                  {/* Question Header */}
                  <div className="flex items-center justify-between gap-4 pl-2">
                    <h3
                      className="text-lg md:text-lg font-bold text-gray-900 dark:text-white
                        transition-colors duration-300"
                    >
                      {faq.question}
                    </h3>
                    <motion.svg
                      className="w-6 h-6 text-mainColor dark:text-blue-400 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ rotate: open === idx + 1 ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                      />
                    </motion.svg>
                  </div>

                  {/* Answer Body */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: open === idx + 1 ? 1 : 0,
                      height: open === idx + 1 ? "auto" : 0,
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p
                      className="text-gray-600 dark:text-gray-300 text-sm md:text-base
                        leading-relaxed pt-4 pl-2"
                    >
                      {faq.answer}
                    </p>
                  </motion.div>
                </motion.div>
              </Slide>
            </motion.div>
          ))}
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="hidden lg:block"
        >
          <Image
            src={FaqImg}
            alt="Qubartech Faq image"
            height="0"
            width="0"
            className="w-full drop-shadow-xl dark:drop-shadow-2xl rounded-xl"
          />
        </motion.div>
      </div>
    </Fragment>
  );
}
