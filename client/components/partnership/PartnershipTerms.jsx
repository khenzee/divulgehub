import { Check, Megaphone, UserRoundPlus } from "lucide-react";

const COMMITMENTS = [
  {
    icon: Megaphone,
    number: "01",
    title: "Allow project content to be shared",
    summary:
      "DivulgeHub may create and publish social content about the project, including videos and other updates, on its social channels.",
    detail:
      "Content may be created and published once the project is at least halfway complete or after it is finished. By joining the programme, you agree that the project will be made public in this way.",
  },
  {
    icon: UserRoundPlus,
    number: "02",
    title: "Hire two or three contributing students",
    summary:
      "When the product launches, you agree to hire two or three of the students who worked on it as employees.",
    detail:
      "This is a core programme condition, not an optional outcome. Discuss the expected roles and hiring arrangement with us before confirming that your project is a fit.",
  },
];

const PartnershipTerms = () => {
  return (
    <section className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-6">
            <span className="text-caption text-accent-green block mb-3">
              Please read before applying
            </span>
            <h2 className="mb-5">
              Reduced cost comes with two clear commitments.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end">
            <p className="text-white/75">
              We want the terms to be clear from the start. The partnership
              route is right for clients who are comfortable with both
              commitments below.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 border-l border-t border-white/20">
          {COMMITMENTS.map((commitment) => {
            const Icon = commitment.icon;
            return (
              <article
                key={commitment.number}
                className="bg-white/5 border-r border-b border-white/20 p-6 sm:p-8"
              >
                <div className="flex items-start justify-between mb-12">
                  <div className="w-12 h-12 bg-accent-green text-foreground flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-caption text-white/50">
                    {commitment.number}
                  </span>
                </div>
                <h3 className="mb-4">{commitment.title}</h3>
                <p className="mb-4 text-white/90">{commitment.summary}</p>
                <p className="small-text text-white/65">{commitment.detail}</p>
              </article>
            );
          })}
        </div>

        <p className="small-text text-white/60 mt-6 flex items-start gap-2">
          <Check className="w-4 h-4 text-accent-green shrink-0 mt-0.5" />
          These are required conditions of the reduced-cost programme. If they
          do not suit your business, our standard full-service option remains
          available.
        </p>
      </div>
    </section>
  );
};

export default PartnershipTerms;
