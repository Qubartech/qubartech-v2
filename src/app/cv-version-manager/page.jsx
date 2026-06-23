import React from "react";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import CVVersionManagerClient from "@/components/products/CVVersionManagerClient";

export const metadata = {
  title: "CV/Resume Version Manager - Google Docs Add-on | Qubartech",
  description:
    "Manage, categorize, and track different versions of your CV or Resume directly inside Google Docs. Revert to any historical version and export as PDF or DOC automatically.",
  alternates: {
    canonical: "https://qubartech.com/cv-version-manager",
  },
  openGraph: {
    title: "CV/Resume Version Manager - Google Docs Add-on | Qubartech",
    description:
      "Manage different versions of your CV or Resume tailored for various jobs securely in your Google Drive.",
    url: "https://qubartech.com/cv-version-manager",
    type: "website",
  },
};

export default function CVVersionManagerPage() {
  return (
    <>
      <PageTitle title="CV/Resume Version Manager" />
      <PageHeader
        title="CV/Resume Version Manager"
        des="The ultimate Google Docs add-on to organize, categorize, and track tailored versions of your CV or Resume. Fully secure, running on your personal Google Drive and Sheets."
      />
      <PageLayout>
        <CVVersionManagerClient />
      </PageLayout>
    </>
  );
}
