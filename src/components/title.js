import React from "react";
import SparklesText from "@/components/magicui/sparkles-text";

export default function Title({ title, className }) {
  return (
    <>
      <div className={`text-2xl lg:text-3xl font-bold ${className}`}>
        <SparklesText 
          text={title}
          colors={{ first: "#04ba90", second: "#3b82f6" }}
          sparklesCount={6}
          className="capitalize"
        />
      </div>
    </>
  );
}
