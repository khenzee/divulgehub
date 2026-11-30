import ServicesHero from "@/components/service/ServicesHero";
import ServicesDetail from "@/components/service/ServicesDetail";
import ServicesProcess from "@/components/service/ServicesProcess";
import ServicesCTA from "@/components/service/ServicesCTA";
import ServicesEnquiry from "@/components/service/ServicesEnquiry";

export const metadata = {
  title: "Services | DivulgeHub",
  description:
    "Custom software development, business websites, technical consulting, and AI integration. Technology built around the way your business works.",
};

const ServicesPage = () => {
  return (
    <main>
      <ServicesHero />
      <ServicesDetail />
      <ServicesProcess />
      <ServicesCTA />
      <ServicesEnquiry />
    </main>
  );
};

export default ServicesPage;
