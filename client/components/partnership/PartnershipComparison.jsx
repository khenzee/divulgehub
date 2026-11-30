import { ArrowRight, Check, Minus } from "lucide-react";
import Button from "@/components/ui/Button";

const OPTIONS = [
  {
    name: "Partnership",
    label: "Reduced-cost collaboration",
    description:
      "For founders and businesses with a launch-ready project who accept the programme commitments.",
    points: [
      "Significantly reduced development cost",
      "Instructor contributes and supervises trained students",
      "Project content may be published on DivulgeHub social channels",
      "Hire two or three participating students after launch",
    ],
    featured: true,
  },
  {
    name: "Standard full service",
    label: "A conventional client engagement",
    description:
      "For clients who prefer a standard agency engagement without the programme conditions.",
    points: [
      "Standard project pricing, scoped for your requirements",
      "Work directly with the agency team",
      "No student-hiring commitment",
      "No programme-related social content commitment",
    ],
    featured: false,
  },
];

const PartnershipComparison = () => {
  return (
    <section className="bg-white text-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
          <span className="text-caption text-accent-green block mb-3">
            Choose the right route
          </span>
          <h2 className="mb-5">Partnership or standard full service?</h2>
          <p className="text-foreground/75">
            Both routes are available. The difference is the cost arrangement
            and the commitments attached to the partnership programme.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 border-l border-t border-neutral-300">
          {OPTIONS.map((option) => (
            <article
              key={option.name}
              className={`border-r border-b p-6 sm:p-8 ${
                option.featured
                  ? "bg-background border-neutral-300"
                  : "bg-white border-neutral-300"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h3>{option.name}</h3>
                <span
                  className={`text-caption px-3 py-1.5 ${
                    option.featured
                      ? "bg-accent-green text-foreground"
                      : "bg-neutral-100 text-foreground/65"
                  }`}
                >
                  {option.label}
                </span>
              </div>
              <p className="text-foreground/75 mb-7">{option.description}</p>
              <ul className="space-y-4">
                {option.points.map((point, index) => {
                  const Icon = option.featured ? Check : index < 2 ? Check : Minus;
                  return (
                    <li key={point} className="flex items-start gap-3">
                      <Icon
                        className={`w-5 h-5 shrink-0 ${
                          option.featured || index < 2
                            ? "text-accent-green"
                            : "text-foreground/35"
                        }`}
                      />
                      <span className="small-text">{point}</span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <p className="small-text text-foreground/70">
            Not sure which route fits? Tell us about the project and we can
            discuss the options.
          </p>
          <Button href="#apply" variant="dark" size="md">
            Ask About Your Project
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PartnershipComparison;
