import Head from "next/head";
import React from "react";

export default function PageTitle({ title }) {
  return (
    <>
      <Head>
        <title className="capitalize">{title || ""} - Qubartech</title>
      </Head>
    </>
  );
}
