import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import ProjectPage from "@/components/pages/project";
import PageTitle from "@/components/pageTitle";

export default function Projects() {
  return (
    <>
      <PageTitle title="Projects" />
      <PageHeader title="Our Projects" />{" "}
      <PageLayout>
        <div>
          <ProjectPage />
        </div>
      </PageLayout>
    </>
  );
}
