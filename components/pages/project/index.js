"use client"
import { AnimatePresence } from "framer-motion";
import React, { useState } from "react";
// import { Fade } from "react-reveal";
// import { Link, useLocation } from "react-router-dom";
import projectList from "./projectList";
// import Title from "../title";
import ProjectButton from "./projectButton";
import Projects from "./projects";

export default function ProjectPage() {
  const [items, setItems] = useState([
    ...projectList.sort((b, a) => a.id - b.id),
  ]);

  // const location = useLocation();
  // const path = location.pathname;

  return (
    <div className="containerCustom gap">
      {/* <Title title="projects" /> */}
      <ProjectButton setItem={setItems} items={items} />

      <AnimatePresence>
        <div className="grid lg:grid-cols-3 sm:grid-cols-2 columns-1 gap-1 justify-items-center">
          <Projects items={items} setItem={setItems} />{" "}
        </div>
      </AnimatePresence>
    </div>
  );
}
