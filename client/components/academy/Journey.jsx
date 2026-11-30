import {
  CheckCircle2,
} from "lucide-react";

const Journey = () => {
    const roadmap = [
      {
        step: "01",
        title: "Foundations & Architecture",
        description:
          "Master language fundamentals, memory models, clean architecture, Git workflows, and engineering problem-solving.",
      },
      {
        step: "02",
        title: "Intensive Build Sprints",
        description:
          "Design, build, and connect end-to-end applications with secure authentication, databases, and modern frameworks.",
      },
      {
        step: "03",
        title: "Deployment & Cloud Scale",
        description:
          "Implement CI/CD pipelines, Docker containers, performance monitoring, and production cloud infrastructure.",
      },
      {
        step: "04",
        title: "Capstone & Hiring Showcase",
        description:
          "Ship your flagship production capstone project, present to industry panelists, and prepare for tech hiring loops.",
      },
    ];
  return (
    <section className="bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 mb-2 block">
            The Learning Journey
          </span>
          <h2 className="mb-4 text-foreground">
            How You&apos;ll Progress
          </h2>
          <p className="text-foreground">
            A structured progression engineered to build your confidence step by
            step from fundamental principles to full production ownership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {roadmap.map((step, idx) => (
            <div
              key={idx}
              className="relative p-7 bg-white border flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl font-extrabold font-heading text-orange-500/30 mb-4 block">
                  {step.step}
                </span>
                <h3 className="text-lg font-bold font-heading text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-foreground/75 leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center gap-2 text-xs font-semibold text-orange-600">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Phase Milestone</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
