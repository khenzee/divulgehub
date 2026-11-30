import React from 'react'
import {

  Code2,
  Users,
  Award,

  Laptop,
} from "lucide-react";

const WhyUs = () => {
     const pillars = [
       {
         icon: Code2,
         title: "Production-Grade Projects",
         description:
           "You don't build toy to-do apps. You architect scalable systems, authenticated APIs, complex state machines, and relational database schemas.",
       },
       {
         icon: Users,
         title: "Senior Engineer Mentorship",
         description:
           "Get direct 1-on-1 code reviews and weekly architectural feedback from engineers who work on real enterprise and fintech systems.",
       },
       {
         icon: Laptop,
         title: "Agile Team Sprints",
         description:
           "Collaborate in cross-functional pods with sprint planning, standups, and Git branches to build real-world engineering teamwork skills.",
       },
       {
         icon: Award,
         title: "Career & Portfolio Launch",
         description:
           "Graduate with verified GitHub repositories, optimized LinkedIn & resume positioning, and mock technical interview preparation.",
       },
     ];
  return (
    <section
      id="why-us"
      className="bg-white border-y border-neutral-200"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2 block">
            The Divulge Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight mb-4 text-foreground">
            Built for Employment, Not Just Completion.
          </h2>
          <p className="text-foreground">
            Traditional courses teach isolated syntax. At Divulge Academy, you
            learn how engineering teams actually design, test, review, and ship
            production software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-7 bg-background flex flex-col justify-between border border-neutral-200/60 transition-transform duration-200 hover:-translate-y-1 "
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-white border border-neutral-200/80 flex items-center justify-center text-foreground mb-5">
                    <Icon className="w-6 h-6 text-orange-500 stroke-[1.75]" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-foreground mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-foreground/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyUs