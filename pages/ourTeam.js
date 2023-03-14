import React from "react";
import PageTitle from "../components/pageTitle";
import PageHeader from './../components/pageHeader';
import PageLayout from './../components/pageLayout';

export default function OurTeam(props) {
  return (
    <>
      <PageTitle title="Our Team" />
      <PageHeader title="Our team" />{" "}
      <PageLayout>
        <div>This is team page</div>
      </PageLayout>
    </>
  );
}
