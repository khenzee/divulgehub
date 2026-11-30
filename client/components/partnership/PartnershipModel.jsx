import { BriefcaseBusiness, GraduationCap, UsersRound } from "lucide-react";

const BENEFITS = [
  {
    icon: BriefcaseBusiness,
    title: "For your business",
    description:
      "Get a meaningful reduction in development cost and create visibility for a product you intend to launch.",
  },
  {
    icon: GraduationCap,
    title: "For the students",
    description:
      "Students work on a real product with real constraints, building practical experience and portfolio evidence.",
  },
  {
    icon: UsersRound,
    title: "For the team",
    description:
      "The instructor supervises the student team and contributes directly to the project, helping keep delivery guided and accountable.",
  },
];

const PartnershipModel = () => {
  return (
    <section id="programme" className="bg-background text-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-6">
            <span className="text-caption text-accent-green block mb-3">
              How the programme works
            </span>
            <h2 className="mb-5">
              A real product. A guided team. A shared commitment.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex items-end">
            <p className="text-foreground/75">
              Your project is built by trained Academy students working under
              the instructor&apos;s supervision, with the instructor also
              contributing hands-on. That collaboration makes a significantly
              lower development cost possible.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-l border-t border-neutral-300">
          {BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <article
                key={benefit.title}
                className={`min-h-[300px] bg-white border-r border-b border-neutral-300 p-6 sm:p-8 flex flex-col ${
                  index === 1 ? "md:translate-y-6" : ""
                }`}
              >
                <div className="w-12 h-12 bg-background border border-neutral-300 flex items-center justify-center mb-12">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="mb-3">{benefit.title}</h3>
                <p className="text-foreground/75">{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PartnershipModel;
