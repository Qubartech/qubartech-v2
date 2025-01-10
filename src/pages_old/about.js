import PageHeader from "../components/pageHeader";
import PageLayout from "../components/pageLayout";
import PageTitle from "../components/pageTitle";
import AboutPage from "../components/pages/about";

export default function About() {
  return (
    <>
      <PageTitle title="About" />
      <PageHeader title="About us" />{" "}
      <PageLayout>
        <div>
          <AboutPage />
        </div>
      </PageLayout>
    </>
  );
}
