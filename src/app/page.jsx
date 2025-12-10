import PageTitle from "@/components/pageTitle";
import Header from "@/components/header/header";
import PageLayout from "@/components/pageLayout";
import Welcome from "@/components/welcome";
import Service from "@/components/service/service";
import ChooseUs from "@/components/chooseUs";
import HaveQuestion from "@/components/haveQuestion";
import ClientFeedBack from "@/components/clientFeedBack";
import OurTeam from "@/components/ourTeam";
import Faq from "@/components/faq";

export const metadata = {
  title: "Home - Qubartech | Professional Software Development",
  description:
    "Welcome to Qubartech - Your trusted partner for custom software development, web design, mobile apps, and IT solutions.",
  alternates: {
    canonical: "https://qubartech.com",
  },
  openGraph: {
    title: "Qubartech - Professional Software Development",
    description: "Custom web, mobile, and software solutions for your business",
    url: "https://qubartech.com",
    type: "website",
  },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Qubartech",
    description: "Professional software development and IT solutions company",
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
    areaServed: ["BD", "US", "GB", "IN"],
    serviceType: [
      "Web Development",
      "Mobile App Development",
      "Software Development",
      "IT Consulting",
    ],
  };

  return (
    <>
      <PageTitle title="Home" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <PageLayout>
        <Welcome />
        <Service />
        <ChooseUs />
        <HaveQuestion />
        <OurTeam />
        <Faq />
      </PageLayout>
    </>
  );
}
