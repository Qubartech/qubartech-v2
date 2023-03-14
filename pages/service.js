import React from "react";
import PageHeader from "../components/pageHeader";
import PageLayout from "../components/pageLayout";
import PageTitle from "../components/pageTitle";

export default function Service() {
  return (
    <>
      <PageTitle title="Service" />
      <PageHeader title="Our Service" />{" "}
      <PageLayout>
        <div>This is service page</div>
      </PageLayout>
    </>
  );
}
