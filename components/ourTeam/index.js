"use client"
import React from "react";
import Title from "../title";
import TeamCard from "./teamCard";
import teamMember from "@/utils/teamMember";

export default function OurTeam(props) {
  return (
    <>
      <div className="gap">
        <div className="mx-auto">
          <div className="mx-auto max-w-full text-center mb-8 lg:mb-7">
            <Title title="Our Amazing Team" className="text-center" />
          </div>
          <div className="grid gap-4 mb-6 lg:mb-16 md:grid-cols-2 xl:grid-cols-5">
            {teamMember.map((member, idx) => (
              <TeamCard key={idx} member={member} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
