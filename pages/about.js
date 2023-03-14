import React from "react";
import PageLayout from "../components/pageLayout";
import PageHeader from "./../components/pageHeader";
import PageTitle from "./../components/pageTitle";

export default function About(props) {
  return (
    <>
      <PageTitle title="About" />
      <PageHeader title="About us" />{" "}
      <PageLayout>
        <div>This is about page</div>
      </PageLayout>
    </>
  );
}
