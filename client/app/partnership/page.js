import PartnershipHero from "@/components/partnership/PartnershipHero";
import PartnershipModel from "@/components/partnership/PartnershipModel";
import PartnershipTerms from "@/components/partnership/PartnershipTerms";
import PartnershipComparison from "@/components/partnership/PartnershipComparison";
import PartnershipEnquiry from "@/components/partnership/PartnershipEnquiry";

export const metadata = {
  title: "Partnership Programme | DivulgeHub",
  description:
    "Launch-ready businesses can work with DivulgeHub on reduced-cost software development through our supervised student partnership programme.",
};

const PartnershipPage = () => {
  return (
    <main>
      <PartnershipHero />
      <PartnershipModel />
      <PartnershipTerms />
      <PartnershipComparison />
      <PartnershipEnquiry />
    </main>
  );
};

export default PartnershipPage;
