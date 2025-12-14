import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import AboutPage from "@/components/pages/about";

export const metadata = {
  title: "About Us - Qubartech | Software Development Company",
  description:
    "Learn about Qubartech - Our mission, values, team expertise, and commitment to delivering excellent software solutions.",
  alternates: {
    canonical: "https://qubartech.com/about",
  },
  openGraph: {
    title: "About Qubartech - Software Development Company",
    description: "Learn about our team, mission, and values",
    url: "https://qubartech.com/about",
    type: "website",
  },
};

export default function About() {
  return (
    <>
      <PageTitle title="About" />
      <PageHeader
        title="About us"
        des="Learn about our team, mission, and values"
      />{" "}
      <PageLayout>
        <div>
          <AboutPage />
        </div>
      </PageLayout>
    </>
  );
}
