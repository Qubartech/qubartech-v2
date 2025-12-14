import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import ProjectPage from "@/components/pages/project";
import PageTitle from "@/components/pageTitle";

export const metadata = {
  title: "Our Projects - Qubartech | Portfolio & Case Studies",
  description:
    "Explore Qubartech's portfolio of successful projects. See our work in web development, mobile apps, and custom software solutions.",
  alternates: {
    canonical: "https://qubartech.com/projects",
  },
  openGraph: {
    title: "Projects - Qubartech",
    description: "View our portfolio of successful software projects",
    url: "https://qubartech.com/projects",
    type: "website",
  },
};

export default function Projects() {
  return (
    <>
      <PageTitle title="Projects" />
      <PageHeader
        title="Our Projects"
        des="Explore Qubartech's portfolio of successful projects."
      />{" "}
      <PageLayout>
        <div>
          <ProjectPage />
        </div>
      </PageLayout>
    </>
  );
}
