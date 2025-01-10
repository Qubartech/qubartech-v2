import teamMember from "@/utils/teamMember";
import TeamCard from "../components/ourTeam/teamCard";
import PageHeader from '../components/pageHeader';
import PageLayout from '../components/pageLayout';
import PageTitle from "../components/pageTitle";

export default function OurTeam() {
  return (
    <>
      <PageTitle title="Our Team" />
      <PageHeader title="Our Amazing team" />{" "}
      <PageLayout>
        <div className="grid gap-4 mb-6 lg:mb-16 md:grid-cols-2 xl:grid-cols-5">
          {teamMember.map((member, idx) => (
            <TeamCard key={idx} member={member} />
          ))}
        </div>
      </PageLayout>
    </>
  );
}
