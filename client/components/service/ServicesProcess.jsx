import Image from "next/image";

const STEPS = [
  {
    number: "01",
    title: "Understand",
    description:
      "We start with the real problem — your users, your business goal, the constraints, and what success actually looks like. No assumptions, no premature builds.",
  },
  {
    number: "02",
    title: "Build",
    description:
      "We shape the solution, develop it in practical stages, and keep communication clear throughout. You see real progress, not just status updates.",
  },
  {
    number: "03",
    title: "Launch",
    description:
      "We test, refine, deploy, and make sure your team has everything it needs to operate confidently. Then we stay available for what comes next.",
  },
];

const ServicesProcess = () => {
  return (
    <section className="relative overflow-hidden bg-foreground text-white">
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/divulgeherobg.png"
          alt="DivulgeHub pattern"
          fill
          className="object-cover opacity-30"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-5">
            <span className="text-caption text-accent-green block mb-3">
              How we work
            </span>
            <h2>From a clear brief to a working solution.</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-white/75 max-w-xl">
              Our process is direct, collaborative, and built to keep decisions
              visible before work becomes expensive to change.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/15">
          {STEPS.map((step, index) => (
            <article
              key={step.number}
              className={`pt-8 pb-2 md:pr-8 ${
                index > 0
                  ? "md:border-l md:border-white/15 md:pl-8"
                  : ""
              }`}
            >
              <span className="text-caption text-accent-green block mb-10">
                {step.number}
              </span>
              <h4 className="mb-4">{step.title}</h4>
              <p className="text-white/70">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesProcess;
