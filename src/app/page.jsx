import PageTitle from "@/components/pageTitle";
import Header from "@/components/header/header";
import PageLayout from "@/components/pageLayout";
import Welcome from "@/components/welcome";
import AIServicesGrid from "@/components/ai/AIServicesGrid";
import AILivePlayground from "@/components/ai/AILivePlayground";
import AIProjectCalculator from "@/components/ai/AIProjectCalculator";
import AICaseStudies from "@/components/ai/AICaseStudies";
import AITechStack from "@/components/ai/AITechStack";
import Service from "@/components/service/service";
import ChooseUs from "@/components/chooseUs";
import HaveQuestion from "@/components/haveQuestion";
import OurTeam from "@/components/ourTeam";
import Faq from "@/components/faq";

export const metadata = {
  title: "Qubartech | Enterprise AI Solutions & Intelligent Software Engineering",
  description:
    "Partner with Qubartech to build production-grade Autonomous AI Agents, Enterprise RAG, Custom LLM Fine-Tuning, and AI-Powered Web & Mobile Software.",
  alternates: {
    canonical: "https://qubartech.com",
  },
  openGraph: {
    title: "Qubartech - Enterprise AI Solutions & Software Engineering",
    description:
      "Design, build, and deploy production AI systems, autonomous agent workflows, and full-stack software that scale your revenue.",
    url: "https://qubartech.com",
    type: "website",
  },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Qubartech",
    description:
      "Enterprise AI Solutions and Intelligent Software Engineering company specializing in Autonomous Agents, RAG, and Custom LLMs.",
    url: "https://qubartech.com",
    logo: "https://qubartech.com/logo.png",
    sameAs: [
      "https://twitter.com/QubarTech",
      "https://www.linkedin.com/company/qubartech",
      "https://www.facebook.com/QubarTech",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+880-161-088-1871",
      contactType: "Customer Support",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "BD",
      addressLocality: "Bangladesh",
    },
    areaServed: ["US", "GB", "EU", "CA", "AU", "BD", "IN"],
    serviceType: [
      "Autonomous AI Agents",
      "Enterprise RAG & Knowledge Bases",
      "Custom LLM Fine-Tuning",
      "AI Software Development",
      "Machine Learning Engineering",
      "Web & Mobile App Development",
    ],
  };

  return (
    <>
      <PageTitle title="Home - AI Solutions & Engineering" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <PageLayout>
        <div className="space-y-12 md:space-y-16">
          <Welcome />
          <AIServicesGrid />
          <AILivePlayground />
          <AIProjectCalculator />
          <AICaseStudies />
          <AITechStack />
          <Service />
          <ChooseUs />
          <HaveQuestion />
          <OurTeam />
          <Faq />
        </div>
      </PageLayout>
    </>
  );
}
