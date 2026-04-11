"use client";
import React from "react";
import { motion } from "framer-motion";
import Title from "../title";
import ServiceCard from "./serviceCard";
import WebSec from "./webDev/index";
import AppDev from "./appDev/index";

export default function Service(props) {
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

  const services = [
    { title: "Web Design", icon: "fa-palette" },
    { title: "Web Development", icon: "fa-code" },
    { title: "App Development", icon: "fa-mobile" },
    { title: "Digital Marketing", icon: "fa-chart-line" },
  ];

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16"
      >
        {services.map((service, idx) => (
          <ServiceCard key={idx} title={service.title} icon={service.icon} />
        ))}
      </motion.div>

      <div className="space-y-12 md:space-y-16">
        <WebSec />
        <AppDev />
      </div>
    </>
  );
}
