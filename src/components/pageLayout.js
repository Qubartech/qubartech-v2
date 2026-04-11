import React from "react";

export default function PageLayout({ children }) {
  return (
    <>
      <div className="lg:px-24 xl:px-32 px-9">
        <div className="max-w-screen-3xl mx-auto py-10">{children}</div>
      </div>
    </>
  );
}
