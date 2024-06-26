import React from "react";
import PageTitle from "../components/pageTitle";
import PageHeader from './../components/pageHeader';
import PageLayout from './../components/pageLayout';
import TeamCard from "../components/ourTeam/teamCard";

export default function OurTeam() {
  return (
    <>
      <PageTitle title="Our Team" />
      <PageHeader title="Our team" />{" "}
      <PageLayout>
      <div className="grid gap-4 mb-6 lg:mb-16 md:grid-cols-2 xl:grid-cols-4">
        <TeamCard />
        <TeamCard />
        <TeamCard />
        <TeamCard />
        <TeamCard />
        <TeamCard />
        <TeamCard />
        <TeamCard />
        <TeamCard />
        <TeamCard />
      </div>
    </PageLayout>
    </>
  );
}
