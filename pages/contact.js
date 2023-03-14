import React from "react";
import PageHeader from "./../components/pageHeader";
import PageLayout from "./../components/pageLayout";
import PageTitle from "./../components/pageTitle";

export default function Contact(props) {
  return (
    <>
      <PageTitle title="Contact Us" />
      <PageHeader title="Contact Us" />{" "}
      <PageLayout>
        <div>This is contact page</div>
      </PageLayout>
    </>
  );
}
