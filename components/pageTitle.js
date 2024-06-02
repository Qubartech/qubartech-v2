import Head from "next/head";
import React from "react";

export default function PageTitle({ title }) {
  const titleWithCompany = `${title} - Qubartech`;
  
  return (
    <>
      <Head>
        <title className="capitalize">{titleWithCompany}</title>
      </Head>
    </>
  );
}
