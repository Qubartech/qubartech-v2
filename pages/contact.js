import React from "react";
import PageHeader from "./../components/pageHeader";
import PageLayout from "./../components/pageLayout";
import PageTitle from "./../components/pageTitle";
import ContactUs from './../components/pages/contact/index';

export default function Contact() {
  return (
    <>
      <PageTitle title="Contact Us" />
      <PageHeader title="Contact Us" />{" "}
      <PageLayout>
        <div>
          <ContactUs/>
        </div>
      </PageLayout>
    </>
  );
}
