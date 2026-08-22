"use client";
import React from "react";
import { motion } from "framer-motion";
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
    { title: "Autonomous AI Agents", icon: "fa-robot" },
    { title: "Enterprise RAG & Search", icon: "fa-brain" },
    { title: "Full-Stack AI & Web Dev", icon: "fa-code" },
    { title: "Mobile & Edge AI Apps", icon: "fa-mobile" },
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
