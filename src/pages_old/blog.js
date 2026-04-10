import PageHeader from "../components/pageHeader";
import PageLayout from "../components/pageLayout";
import PageTitle from "../components/pageTitle";

export default function Blog() {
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
