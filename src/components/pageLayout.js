import React from "react";

export default function PageLayout({ children, className = "" }) {
  return (
    <div className={`px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 w-full max-w-full overflow-x-hidden ${className}`}>
      <div className="max-w-screen-3xl mx-auto py-6 sm:py-8 lg:py-10">{children}</div>
    </div>
  );
}
