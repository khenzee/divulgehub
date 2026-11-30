import { ArrowUpRight, Code2, Globe2, Sparkles, MessagesSquare } from "lucide-react";
import Button from "@/components/ui/Button";

const SERVICES = [
  {
    number: "01",
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Purpose-built web applications and internal tools designed around your workflows, users, and growth plans.",
    details: ["Web applications", "Internal systems", "CRM and operations tools"],
  },
  {
    number: "02",
    icon: Globe2,
    title: "Business Websites",
    description:
      "Fast, credible, and conversion-focused websites that make your brand easier to understand and trust.",
    details: ["Company websites", "Landing pages", "E-commerce platforms"],
  },
  {
    number: "03",
    icon: MessagesSquare,
    title: "Technical & Product Consulting",
    description:
      "Clear, practical guidance to evaluate ideas, unblock technical decisions, and choose the right path forward.",
    details: ["Product strategy", "Technical reviews", "Architecture guidance"],
  },
  {
    number: "04",
    icon: Sparkles,
    title: "AI Integration",
    description:
      "Useful AI workflows embedded into your existing systems to automate repetitive work and improve decisions.",
    details: ["Workflow automation", "AI-powered features", "Custom integrations"],
  },
];

const ServicesOverview = () => {
  return (
    <section id="services" className="bg-background text-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10 md:mb-14">
          <span className="text-caption text-accent-green block mb-3">
            What we build
          </span>
          <h2 className="mb-5">The right solution for the problem in front of you.</h2>
          <p className="max-w-2xl text-foreground/75">
            We keep the work focused on outcomes: a clearer operation, stronger
            customer experience, or a new digital product ready to launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-l border-t border-neutral-300">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="min-h-[390px] bg-white border-r border-b border-neutral-300 p-6 sm:p-8 flex flex-col"
              >
                <div className="flex items-start justify-between mb-16">
                  <div className="w-12 h-12 bg-background border border-neutral-300 flex items-center justify-center">
                    <Icon className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <span className="text-caption text-foreground/50">
                    {service.number}
                  </span>
                </div>
                <h3 className="mb-4 max-w-md">{service.title}</h3>
                <p className="text-foreground/75 mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.details.map((detail) => (
                    <li key={detail} className="small-text flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-accent-green" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <Button
                    href="#start-project"
                    variant="outline"
                    size="sm"
                  >
                    Discuss This Service
                    <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
