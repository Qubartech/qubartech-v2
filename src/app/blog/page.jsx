import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import { BlogContent } from "@/components/blog/BlogContent";
import Faq from "@/components/faq";

export const metadata = {
  title: "Blog - Qubartech | Software Development Articles & Insights",
  description:
    "Read latest articles and insights about software development, mobile development, web technologies, and industry best practices.",
  alternates: {
    canonical: "https://qubartech.com/blog",
  },
  openGraph: {
    title: "Blog - Qubartech",
    description: "Articles and insights on software development and technology",
    url: "https://qubartech.com/blog",
    type: "website",
  },
};

export default function Blog() {
  return (
    <>
      <PageTitle title="Blog" />
      <PageHeader
        title="Latest Articles & Insights"
        des="Explore in-depth articles on Android development, Kotlin, and
                software engineering best practices."
      />
      <PageLayout>
        <BlogContent />
        <Faq />
      </PageLayout>
    </>
  );
}
