import React from "react";
import PageTitle from "./../components/pageTitle";
import PageHeader from './../components/pageHeader';
import PageLayout from './../components/pageLayout';

export default function Projects(props) {
  return (
    <>
      <PageTitle title="Projects" />
      <PageHeader title="Our Projects" />{" "}
      <PageLayout>
        <div>This is project page</div>
      </PageLayout>
    </>
  );
}
