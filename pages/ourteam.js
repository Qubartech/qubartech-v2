import React from "react";
import PageTitle from "../components/pageTitle";
import PageHeader from './../components/pageHeader';
import PageLayout from './../components/pageLayout';
import TeamCard from "../components/ourTeam/teamCard";
import teamMember from "@/utils/teamMember";

export default function OurTeam() {
  return (
    <>
      <PageTitle title="Our Team" />
      <PageHeader title="Our Amazing team" />{" "}
      <PageLayout>
        <div className="grid gap-4 mb-6 lg:mb-16 md:grid-cols-2 xl:grid-cols-5">
          {teamMember.map((member, idx) => (
            <TeamCard key={idx} member={member} />
          ))}
        </div>
      </PageLayout>
    </>
  );
}
