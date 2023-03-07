import React from "react";
import ServiceCard from './serviceCard';

export default function Service(props) {
  return (
    <>
      <div className="gap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ServiceCard/>
          <ServiceCard/>
          <ServiceCard/>
          <ServiceCard/>
        </div>
      </div>
    </>
  );
}
