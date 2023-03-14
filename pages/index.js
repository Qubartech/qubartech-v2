import AppDev from "../components/appDev";
import ChooseUs from "../components/chooseUs";
import Faq from "../components/faq";
import HaveQuestion from "../components/haveQuestion";
import OurTeam from "../components/ourTeam";
import PageTitle from "../components/pageTitle";
import WebSec from "../components/webDev";
import ClientFeedBack from "./../components/clientFeedBack/index";
import Header from "./../components/header/header";
import PageLayout from "./../components/pageLayout";
import Service from "./../components/service/service";

export default function Home() {
  return (
    <>
      <PageTitle title="Home" />
      <PageLayout>
        <Header />
        <Service />
        <WebSec />
        <AppDev />
        <ChooseUs />
        <HaveQuestion />
        <ClientFeedBack />
        <OurTeam />
        <Faq />
      </PageLayout>

      {/* <h1 className="text-3xl font-bold">Welcome to our website</h1>
      <p>
        QubarTech is a software development company based in Bangladesh run by a
        team of developers with the goal of providing the best software
        solutions for individuals or businesses. We are dedicated and focused on
        developing the best quality and robust software for our local and
        international clients. We are recognized for our great communication
        skills and relationships with our clients. We try to figure out our
        client&apos;s exact problems and needs by asking necessary questions
        regarding the requirements. We don&apos;t just finish project take
        payment and close the deal, we also take responsibility and provide
        support for any future problems and updates.
      </p> */}
    </>
  );
}
