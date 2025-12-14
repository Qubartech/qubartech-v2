import Faq from "@/components/faq";
import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import ContactUs from "@/components/pages/contact";
import PageTitle from "@/components/pageTitle";

export const metadata = {
  title: "Contact Us - Qubartech | Get in Touch",
  description:
    "Contact Qubartech for your software development needs. Reach out via email, phone, or our contact form. We're ready to help!",
  alternates: {
    canonical: "https://qubartech.com/contact",
  },
  openGraph: {
    title: "Contact Us - Qubartech",
    description: "Get in touch with our team",
    url: "https://qubartech.com/contact",
    type: "website",
  },
};

export default function Contact() {
  return (
    <>
      <PageTitle title="Contact Us" />
      <PageHeader
        title="Contact Us"
        des="Contact Qubartech for your software development needs. Reach out via email, phone, or our contact form. We're ready to help!"
      />{" "}
      <PageLayout>
        <div>
          <ContactUs />
          <Faq />
        </div>
      </PageLayout>
    </>
  );
}
