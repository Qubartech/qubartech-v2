import Faq from "@/components/faq";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import Service from "@/components/service/service";
import React from "react";

export const metadata = {
  title: "Our Services - Qubartech | Web, Mobile & Software Development",
  description:
    "Explore our comprehensive software development services: web development, mobile app development, custom solutions, and digital transformation.",
  alternates: {
    canonical: "https://qubartech.com/service",
  },
  openGraph: {
    title: "Services - Qubartech",
    description: "Professional web, mobile, and software development services",
    url: "https://qubartech.com/service",
    type: "website",
  },
};

export default function OurServicePage() {
  return (
    <>
      <PageTitle title="Service" />
      <PageHeader
        title="Our Service"
        des="Explore our comprehensive software development services."
      />
      <PageLayout>
        <div className="pt-6">
          <Service />
          <Faq />
        </div>
      </PageLayout>
    </>
  );
}
