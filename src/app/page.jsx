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
import SubscribeNewsletter from "@/components/subscribe/SubscribeNewsletter";
import Faq from "@/components/faq";

export const metadata = {
  title: "Qubartech | Next-Gen AI Startup & Intelligent Systems Engineering",
  description:
    "Qubartech is a fast-paced AI engineering startup. We help founders and businesses build and launch Autonomous AI Agents, Enterprise RAG, and AI-Powered Software in weeks.",
  alternates: {
    canonical: "https://qubartech.com",
  },
  openGraph: {
    title: "Qubartech - Next-Gen AI Startup & Systems Engineering",
    description:
      "Design, build, and deploy production AI agents, zero-hallucination RAG, and AI-native applications that launch fast.",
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
      "Next-Gen AI and Modern Software Engineering Startup specializing in Autonomous AI Agents, Enterprise RAG, and Custom LLMs.",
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
      "AI Startup MVP Development",
      "Autonomous AI Agents",
      "Enterprise RAG & Knowledge Bases",
      "Custom LLM Fine-Tuning",
      "Full-Stack AI Web & Mobile Apps",
    ],
  };

  return (
    <>
      <PageTitle title="Home - AI Startup & Engineering" />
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
          <SubscribeNewsletter />
          <Faq />
        </div>
      </PageLayout>
    </>
  );
}
