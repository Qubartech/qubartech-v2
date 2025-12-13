"use client"
import React from "react";
import Title from "../title";
import TeamCard from "./teamCard";
import teamMember from "@/utils/teamMember";

export default function OurTeam(props) {
  return (
    <>
      <div className="py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12 lg:mb-16">
            <Title title="Our Amazing Team" className="text-center" />
            <p className="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-400">
              Meet the talented individuals behind QubarTech
            </p>
          </div>
          <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 auto-rows-fr mt-14">
            {teamMember.map((member, idx) => (
              <TeamCard key={idx} member={member} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
