import React from "react";
import PageTitle from "./../components/pageTitle";
import PageHeader from './../components/pageHeader';
import PageLayout from './../components/pageLayout';

export default function Products(props) {
  return (
    <>
      <PageTitle title="Products" />
      <PageHeader title="Our Products" />{" "}
      <PageLayout>
        <div>This is products page</div>
      </PageLayout>
    </>
  );
}
