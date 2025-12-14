import Faq from "@/components/faq";
import HaveQuestion from "@/components/haveQuestion";
import TeamCard from "@/components/ourTeam/teamCard";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";
import teamMember from "@/utils/teamMember";

export const metadata = {
  title: "Our Team - Qubartech | Talented Developers & Experts",
  description:
    "Meet our talented team of software developers, designers, and engineers. Learn about the experts behind Qubartech's success.",
  alternates: {
    canonical: "https://qubartech.com/ourteam",
  },
  openGraph: {
    title: "Our Team - Qubartech",
    description: "Meet our talented team of experts",
    url: "https://qubartech.com/ourteam",
    type: "website",
  },
};

export default function OurTeam() {
  return (
    <>
      <PageTitle title="Our Team" />
      <PageHeader
        title="Our Amazing team"
        des="Meet the talented individuals behind QubarTech"
      />
      <PageLayout>
        <div className="grid gap-4 mb-6 lg:mb-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-5 pt-9 content-evenly">
          {teamMember.map((member, idx) => (
            <TeamCard key={idx} member={member} />
          ))}
        </div>

        <HaveQuestion />
        <Faq />
      </PageLayout>
    </>
  );
}
