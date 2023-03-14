import React from "react";
import PageTitle from './../components/pageTitle';
import PageHeader from './../components/pageHeader';
import PageLayout from './../components/pageLayout';

export default function Blog(props) {
  return (
    <>
      <PageTitle title="Blog" />
      <PageHeader title="Our Blogs" />{" "}
      <PageLayout>
        <div>This is blog page</div>
      </PageLayout>
    </>
  );
}
