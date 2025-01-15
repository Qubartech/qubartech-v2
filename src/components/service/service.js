"use client"
import React from "react";
import Title from "../title";
import ServiceCard from "./serviceCard";
import WebSec from './webDev/index';
import AppDev from './appDev/index';

export default function Service(props) {
  return (
    <>
    
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ServiceCard title="Web design" />
          <ServiceCard title="Web development" />
          <ServiceCard title="App development" />
          <ServiceCard title="Digital Marketing" />
        </div>

        <div>
          <WebSec />
        <AppDev />
        </div>
    </>
  );
}
