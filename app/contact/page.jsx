import PageHeader from "@/components/pageHeader";
import PageLayout from "@/components/pageLayout";
import ContactUs from "@/components/pages/contact";
import PageTitle from "@/components/pageTitle";

export default function Contact() {
  return (
    <>
      <PageTitle title="Contact Us" />
      <PageHeader title="Contact Us" />{" "}
      <PageLayout>
        <div>
          <ContactUs/>
        </div>
      </PageLayout>
    </>
  );
}
