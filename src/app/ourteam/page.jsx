import Faq from "@/components/faq";
import HaveQuestion from "@/components/haveQuestion";
import TeamCard from "@/components/ourTeam/teamCard";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import PageTitle from "@/components/pageTitle";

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

export const revalidate = 60; // Cache and revalidate every 60 seconds

async function getTeamMembers() {
  const erpUrl = process.env.NEXT_PUBLIC_ERP_API_URL || "http://localhost:3000/api";
  try {
    const res = await fetch(`${erpUrl}/qubartech/team`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("Failed to fetch");
    const json = await res.json();
    if (json && json.success && Array.isArray(json.data)) {
      // Filter active and map database fields to match component structure
      return json.data
        .filter((m) => m.isActive)
        .map((m) => ({
          name: m.name,
          position: m.position,
          image: m.image,
          social: {
            facebook: m.facebook,
            linkedin: m.linkedin,
            github: m.github,
            portfolio: m.portfolio,
            x: m.x,
          },
        }));
    }
  } catch (error) {
    console.error("Error fetching team members from ERP, falling back to static json:", error);
  }
  // Fallback to static JSON
  const staticTeam = await import("@/utils/teamMember.json");
  return staticTeam.default;
}

export default async function OurTeam() {
  const teamMembers = await getTeamMembers();

  return (
    <>
      <PageTitle title="Our Team" />
      <PageHeader title="Our Amazing team" des="Meet the talented individuals behind QubarTech" />
      <PageLayout>
        <div className="grid gap-4 mb-6 lg:mb-16 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-5 pt-9 content-evenly">
          {teamMembers.map((member, idx) => (
            <TeamCard key={idx} member={member} />
          ))}
        </div>

        <HaveQuestion />
        <Faq />
      </PageLayout>
    </>
  );
}

