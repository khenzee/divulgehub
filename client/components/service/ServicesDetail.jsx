import Image from "next/image";
import { ArrowUpRight, Code2, Globe2, MessagesSquare, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

const SERVICES = [
  {
    icon: Code2,
    title: "Custom Software Development",
    subtitle: "Built for your workflow, not around it.",
    description:
      "Every business has processes that generic software cannot handle well. We build purpose-designed web applications, internal tools, and operational platforms that mirror the way your team actually works — eliminating manual workarounds and scaling as you grow.",
    whoItsFor: "Businesses with complex internal processes, growing startups needing a bespoke product, or teams outgrowing spreadsheets and manual workflows.",
    deliverables: [
      "Full-cycle product development — research to deployment",
      "Custom web applications and internal dashboards",
      "CRM systems and operations management tools",
      "API design, database architecture, and third-party integrations",
      "Post-launch support and iterative improvements",
    ],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Developer writing code on a monitor",
  },
  {
    icon: Globe2,
    title: "Business Websites",
    subtitle: "Your brand, credible and conversion-ready.",
    description:
      "A strong web presence is the first thing customers check. We build fast, responsive, and conversion-focused websites that communicate what your business does, build trust quickly, and move visitors toward action — whether that is a purchase, booking, or enquiry.",
    whoItsFor: "New businesses launching their first website, established companies refreshing an outdated brand, or teams needing a high-performing e-commerce platform.",
    deliverables: [
      "Corporate and brand websites with clear messaging",
      "Landing pages optimised for lead generation",
      "E-commerce platforms with payment integration",
      "SEO-ready structure and mobile-first responsive design",
      "Content management setup for easy updates",
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1115&auto=format&fit=crop",
    imageAlt: "Modern website displayed on a laptop screen",
  },
  {
    icon: MessagesSquare,
    title: "Technical & Product Consulting",
    subtitle: "Clear direction before you commit resources.",
    description:
      "Not every problem needs a full build. Sometimes what you need is a sharp second opinion — someone who can evaluate your idea, review your architecture, unblock a technical decision, or help you understand what to build (and what not to). We provide that guidance clearly and practically.",
    whoItsFor: "Founders evaluating a product idea, teams stuck on architectural decisions, or non-technical leaders hiring their first developer and needing a trusted advisor.",
    deliverables: [
      "Product feasibility and technical assessment",
      "Architecture reviews and technology selection",
      "Build-vs-buy analysis and vendor evaluation",
      "Hiring guidance for technical roles",
      "Roadmap planning and scoping for MVP or V1",
    ],
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Team collaborating around a whiteboard during a strategy session",
  },
  {
    icon: Sparkles,
    title: "AI Integration",
    subtitle: "Practical intelligence, embedded where it matters.",
    description:
      "AI is most useful when it quietly removes friction — automating repetitive tasks, surfacing patterns in your data, or giving your product capabilities that would take a team of people to replicate. We embed practical AI workflows into your existing systems so you get real value, not just buzzwords.",
    whoItsFor: "Businesses looking to automate repetitive operations, product teams adding intelligent features, or companies wanting to make better decisions from their data.",
    deliverables: [
      "Workflow automation with AI agents and assistants",
      "Custom integrations with large language models",
      "Data pipeline design for AI-powered insights",
      "Intelligent features embedded into existing products",
      "Internal tools powered by AI for operational efficiency",
    ],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1170&auto=format&fit=crop",
    imageAlt: "Abstract representation of artificial intelligence and data",
  },
];

const ServiceSection = ({ service, index }) => {
  const Icon = service.icon;
  const isReversed = index % 2 !== 0;

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
        index > 0 ? "pt-16 lg:pt-24 border-t border-neutral-300" : ""
      }`}
    >
      {/* Image Column */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden bg-neutral-200 ${
          isReversed ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      {/* Text Column */}
      <div className={isReversed ? "lg:order-1" : ""}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-accent-green flex items-center justify-center">
            <Icon className="w-5 h-5 text-foreground stroke-[1.75]" />
          </div>
          <span className="text-caption text-accent-green">
            0{index + 1}
          </span>
        </div>

        <h3 className="mb-3">{service.title}</h3>
        <p className="text-foreground/60 font-semibold mb-4">
          {service.subtitle}
        </p>
        <p className="text-foreground/75 mb-6">{service.description}</p>

        {/* Who It's For */}
        <div className="mb-6">
          <h5 className="mb-2">Who this is for</h5>
          <p className="text-foreground/75">{service.whoItsFor}</p>
        </div>

        {/* Deliverables */}
        <ul className="space-y-2.5 mb-8">
          {service.deliverables.map((item) => (
            <li key={item} className="small-text flex items-start gap-2.5">
              <span className="w-1.5 h-1.5 bg-accent-green shrink-0 mt-2" />
              <span className="text-foreground/80">{item}</span>
            </li>
          ))}
        </ul>

        <Button href="#start-project" variant="outline" size="sm">
          Discuss This Service
          <ArrowUpRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

const ServicesDetail = () => {
  return (
    <section id="services" className="bg-background text-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14 md:mb-20">
          <span className="text-caption text-accent-green block mb-3">
            What we build
          </span>
          <h2 className="mb-5">
            The right solution for the problem in front of you.
          </h2>
          <p className="max-w-2xl text-foreground/75">
            Every engagement starts with the problem, not the technology. We
            work across four disciplines to deliver solutions that make your
            business clearer, faster, and more capable.
          </p>
        </div>

        <div className="space-y-16 lg:space-y-24">
          {SERVICES.map((service, index) => (
            <ServiceSection key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesDetail;
