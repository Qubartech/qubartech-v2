"use client";

import React, { useState, useEffect } from "react";
import Title from "../title";
import TeamCard from "./teamCard";
import teamMemberStatic from "@/utils/teamMember.json";
import Link from "next/link";
import { Users, ArrowRight, Sparkles } from "lucide-react";

export default function OurTeam() {
  const [members, setMembers] = useState(teamMemberStatic);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchTeam() {
      const erpUrl = process.env.NEXT_PUBLIC_ERP_API_URL || "http://localhost:3000/api";
      try {
        const res = await fetch(`${erpUrl}/qubartech/team`);
        if (!res.ok) return;
        const json = await res.json();
        if (json && json.success && Array.isArray(json.data) && json.data.length > 0) {
          const mapped = json.data
            .filter((m) => m.isActive)
            .map((m) => ({
              name: m.name,
              position: m.position,
              image: m.image,
              social: {
                facebook: m.facebook,
                linkedin: m.linkedin,
                github: m.github,
                portfolio: m.portfolio,
                x: m.x,
              },
            }));
          if (mapped.length > 0) {
            setMembers(mapped);
          }
        }
      } catch {
        // Keep static members on error
      }
    }
    fetchTeam();
  }, []);

  const displayedMembers = members.slice(0, 3);

  return (
    <section className="relative py-16 md:py-24 lg:py-28 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-mainColor/10 dark:bg-mainColor/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-mainColor/10 dark:bg-mainColor/20 text-mainColor dark:text-blue-400 border border-mainColor/20 mb-4">
            <Users className="h-3.5 w-3.5" />
            <span>The Builders Behind QubarTech</span>
          </div>

          <Title title="Our Amazing Team" className="text-center text-3xl sm:text-4xl lg:text-5xl font-black" />

          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A passionate multidisciplinary team of product architects, full-stack engineers, and mobile specialists crafting next-generation digital experiences.
          </p>
        </div>

        {/* Team Cards Grid */}
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {displayedMembers.map((member, idx) => (
            <TeamCard key={idx} member={member} />
          ))}
        </div>

        {/* View Full Team Call-To-Action */}
        {members.length > 3 && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-14">
            <Link
              href="/ourteam"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-mainColor via-indigo-600 to-purple-600 hover:from-mainColor/90 hover:to-purple-600/90 text-white rounded-xl font-bold shadow-lg shadow-mainColor/25 hover:shadow-xl hover:shadow-mainColor/35 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore All Team Members</span>
              <span className="px-2 py-0.5 rounded-full text-xs bg-white/20 font-mono">
                {members.length}
              </span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
