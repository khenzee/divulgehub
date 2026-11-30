import React from "react";
import { Code2, Globe, Sparkle, UsersRoundCollaboration } from "lucide-react";

const Service = () => {
  const services = [
    {
      icon: UsersRoundCollaboration,
      title: "Tech Consulting",
      description:
        "Strategic guidance to evaluate tech opportunities, solve operational bottlenecks, and choose the right digital solutions.",
    },
    {
      icon: Code2,
      title: "Custom Software",
      description:
        "Bespoke web applications, CRM systems, and internal tools tailored specifically to your unique business workflows.",
    },
    {
      icon: Globe,
      title: "Business Websites",
      description:
        "High-performing, responsive websites and e-commerce platforms designed to showcase your brand and drive conversions.",
    },
    {
      icon: Sparkle,
      title: "AI Integration",
      description:
        "Practical AI workflows, intelligent automation, and custom models embedded seamlessly into your daily operations.",
    },
  ];

  return (
    <section className="lg:text-center text-foreground space-y-6 flex flex-col items-center bg-white">
      <h2 className="capitalize">
        <span className="text-accent-green">Building Solutions</span> That solve real business problems.
      </h2>
      <p className="max-w-3xl  md:mb-24 text-foreground/80">
        We help businesses identify the right technology, build solutions
        tailored to their needs, and integrate intelligent systems that improve
        how they operate. From initial strategy to implementation, we turn
        business challenges into practical digital solutions.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left w-full max-w-7xl">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={index}
              className="p-6 bg-background flex flex-col transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-md bg-white border border-black/5 flex items-center justify-center text-foreground mb-24">
                <Icon className="w-6 h-6 stroke-[1.75]" />
              </div>
              <h4 className="mb-2 text-xl font-bold text-foreground">{service.title}</h4>
              <p className="text-small text-foreground/75 leading-relaxed">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Service;
