import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import Service from "@/components/service/service";
import React from "react";

export default function OurServicePage() {
  return (
    <>
      <PageTitle title="Service" />
      <PageHeader title="Our Service" />{" "}
      <PageLayout>
        <div className="pt-6">
        <Service/>
        </div>
      </PageLayout>
    </ >
  );
}