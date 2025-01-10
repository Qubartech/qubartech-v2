import PageHeader from '../components/pageHeader';
import PageLayout from '../components/pageLayout';
import PageTitle from "../components/pageTitle";

export default function Products() {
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
