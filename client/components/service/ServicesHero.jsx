import Image from "next/image";
import Button from "@/components/ui/Button";

const ServicesHero = () => {
  return (
    <section className="relative min-h-[600px] md:min-h-[680px] overflow-hidden bg-foreground text-white flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/divulgeherobg.png"
          alt="DivulgeHub pattern"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center flex flex-col items-center pt-24">
        <span className="text-caption inline-block bg-accent-green text-foreground px-4 py-2 mb-6">
          Our Services
        </span>
        <h1 className="mb-6">
          Technology built around the way your business works.
        </h1>
        <p className="max-w-2xl text-white/80 mb-10">
          From strategy to launch, we design and build practical digital
          solutions that solve real operational problems and create room for
          growth. No templates, no guesswork — just software that fits.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href="#start-project" variant="green" size="lg">
            Start a Project
          </Button>
          <Button href="#services" variant="outline-light" size="lg">
            See What We Build
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;
