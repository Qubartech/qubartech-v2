import React from "react";
import PageHeader from "./../components/pageHeader";
import PageLayout from "./../components/pageLayout";
import PageTitle from "./../components/pageTitle";
import ProjectPage from "./../components/pages/project/index";

export default function Projects(props) {
  return (
    <>
      <PageTitle title="Projects" />
      <PageHeader title="Our Projects" />{" "}
      <PageLayout>
        <div>
          <ProjectPage />
        </div>
      </PageLayout>
    </>
  );
}
